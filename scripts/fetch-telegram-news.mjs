import fs from 'node:fs/promises';
import path from 'node:path';

const CHANNEL_USERNAME = 'PerekladatskaBratva';
const CHANNEL_WEB_URL = `https://t.me/s/${CHANNEL_USERNAME}`;
const SYNC_CONFIG_PATH = path.resolve('src/data/project-sync.json');
const OUTPUT_PATH = path.resolve('src/data/telegram-news.json');
const IMAGE_OUT_DIR = path.resolve('public/images/news');
const MAX_PAGES = 20;

function decodeHtmlEntities(str) {
  return str
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function htmlToPlainText(html) {
  const withBreaks = html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li)>/gi, '\n')
    .replace(/<[^>]+>/g, '');
  return decodeHtmlEntities(withBreaks)
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractHashtags(text) {
  const matches = text.match(/#[\p{L}\p{N}_]+/gu) || [];
  return Array.from(new Set(matches.map((tag) => tag.toLowerCase())));
}

function stripHashtags(text) {
  return text
    .replace(/(^|\s)#[\p{L}\p{N}_]+/gu, '$1')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function trimAtWord(str, maxLen) {
  if (str.length <= maxLen) return str;
  const sliced = str.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  const base = lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${base.replace(/[.,;:!\-–—\s]+$/u, '')}...`;
}

const GREETING_RE = /^(?:вітаю|вітаємо|привіт|христос\s+воскрес)[^.!?\n]{0,40}[.!?]?\s*$/iu;

function splitTitleAndSummary(cleanText, fallbackTag) {
  const lines = cleanText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return {
      title: `Оновлення: ${fallbackTag}`,
      summary: '',
    };
  }

  // Skip a standalone short greeting line so the headline carries actual news
  const startIdx = lines.length > 1 && GREETING_RE.test(lines[0]) ? 1 : 0;
  let title = lines[startIdx];
  let rest = lines.slice(startIdx + 1).join(' ');

  if (title.length > 115) {
    const sentenceMatches = Array.from(title.matchAll(/[.!?](?:\s+|$)/g));
    let splitPos = -1;
    for (const m of sentenceMatches) {
      const end = (m.index ?? 0) + 1;
      if (end >= 32 && end <= 115) {
        splitPos = end;
        break;
      }
    }
    if (splitPos > 0) {
      const remainder = title.slice(splitPos).trim();
      title = title.slice(0, splitPos).trim();
      rest = [remainder, rest].filter(Boolean).join(' ');
    } else {
      const trimmed = trimAtWord(title, 105);
      const cutBase = trimmed.replace(/\.\.\.$/, '');
      const remainder = title.slice(cutBase.length).trim();
      title = trimmed;
      rest = [remainder, rest].filter(Boolean).join(' ');
    }
  }

  const normalizedRest = rest.replace(/\s+/g, ' ').trim();
  return {
    title: trimAtWord(title, 115),
    summary: trimAtWord(normalizedRest || title, 280),
  };
}

function parsePagePosts(html) {
  const blocks = html.split('class="tgme_widget_message_wrap').slice(1);
  const posts = [];
  let minId = Infinity;

  for (const block of blocks) {
    const idMatch = block.match(new RegExp(`data-post="${CHANNEL_USERNAME}/(\\d+)"`));
    if (!idMatch) continue;

    const id = Number(idMatch[1]);
    if (id < minId) minId = id;

    const dateMatch = block.match(/datetime="([^"]+)"/);
    const textMatch = block.match(/class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/);
    const photoMatch = block.match(
      /tgme_widget_message_photo_wrap[^>]*style="[^"]*background-image:url\('([^']+)'\)/,
    );

    if (!textMatch) continue;

    const rawText = htmlToPlainText(textMatch[1]);
    const hashtags = extractHashtags(rawText);

    posts.push({
      id,
      date: dateMatch ? dateMatch[1].slice(0, 10) : '',
      rawText,
      hashtags,
      photoUrl: photoMatch ? decodeHtmlEntities(photoMatch[1]) : undefined,
    });
  }

  return { posts, minId };
}

async function cachePostImage(postId, photoUrl) {
  if (!photoUrl) return undefined;
  const filename = `tg-${postId}.jpg`;
  const filePath = path.join(IMAGE_OUT_DIR, filename);

  try {
    await fs.access(filePath);
    return `/images/news/${filename}`;
  } catch {
    // Not cached yet; download below
  }

  try {
    const res = await fetch(photoUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!res.ok) return undefined;
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length < 512) return undefined;
    await fs.mkdir(IMAGE_OUT_DIR, { recursive: true });
    await fs.writeFile(filePath, bytes);
    return `/images/news/${filename}`;
  } catch (error) {
    console.warn(`Could not cache image for Telegram post #${postId}:`, error.message);
    return undefined;
  }
}

async function loadExistingSnapshot() {
  try {
    const raw = await fs.readFile(OUTPUT_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function main() {
  const syncRaw = await fs.readFile(SYNC_CONFIG_PATH, 'utf-8');
  const syncConfig = JSON.parse(syncRaw);

  const tagToProject = new Map();
  for (const [slug, cfg] of Object.entries(syncConfig)) {
    const tg = cfg?.telegram;
    if (!tg || !Array.isArray(tg.tags)) continue;
    for (const rawTag of tg.tags) {
      const normalized = String(rawTag).trim().toLowerCase();
      if (normalized) {
        tagToProject.set(normalized, {
          slug,
          label: tg.label || slug,
        });
      }
    }
  }

  if (tagToProject.size === 0) {
    console.log('Telegram sync skipped (no telegram tags configured in project-sync.json).');
    return;
  }

  const seenIds = new Set();
  const matchedPosts = [];
  let before = null;

  try {
    for (let page = 0; page < MAX_PAGES; page++) {
      const url = before ? `${CHANNEL_WEB_URL}?before=${before}` : CHANNEL_WEB_URL;
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
      });
      if (!res.ok) {
        throw new Error(`Telegram HTTP ${res.status} on page ${page + 1}`);
      }
      const html = await res.text();
      const { posts, minId } = parsePagePosts(html);
      if (posts.length === 0) break;

      for (const post of posts) {
        if (seenIds.has(post.id)) continue;
        seenIds.add(post.id);

        const matchedProjects = new Map();
        for (const tag of post.hashtags) {
          const hit = tagToProject.get(tag);
          if (hit) {
            matchedProjects.set(hit.slug, hit.label);
          }
        }

        if (matchedProjects.size > 0) {
          matchedPosts.push({
            ...post,
            projectSlugs: Array.from(matchedProjects.keys()),
            tags: Array.from(matchedProjects.values()),
          });
        }
      }

      if (!Number.isFinite(minId) || minId === before) break;
      before = minId;
    }
  } catch (error) {
    const existing = await loadExistingSnapshot();
    console.warn(
      `Telegram sync failed (${error.message}); keeping existing ${existing.length} cached news items.`,
    );
    return;
  }

  matchedPosts.sort((a, b) => b.id - a.id);

  const items = [];
  for (const post of matchedPosts) {
    const cleanText = stripHashtags(post.rawText);
    const { title, summary } = splitTitleAndSummary(cleanText, post.tags[0]);
    const localImage = await cachePostImage(post.id, post.photoUrl);

    items.push({
      id: `tg-${post.id}`,
      date: post.date,
      tag: post.tags[0],
      tags: post.tags,
      projectSlugs: post.projectSlugs,
      title,
      summary,
      ...(localImage ? { image: localImage, imageAlt: title } : {}),
      url: `https://t.me/${CHANNEL_USERNAME}/${post.id}`,
      urlLabel: 'Читати в Telegram',
      isExternal: true,
    });
  }

  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(items, null, 2)}\n`, 'utf-8');
  console.log(`Telegram synced ${items.length} tagged news items from @${CHANNEL_USERNAME}.`);
}

await main();
