import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Map project slugs to Crowdin numeric project IDs once available.
 * Example: { 'persona-3-reload': 123456, 'cassette-beasts': 654321 }
 */
const CROWDIN_PROJECTS = {};

const OUTPUT_PATH = path.resolve('src/data/crowdin-progress.json');

async function fetchProjectProgress(projectId, token) {
  const url = `https://api.crowdin.com/api/v2/projects/${projectId}/languages/progress?limit=100`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(`Crowdin API HTTP ${res.status} for project ${projectId}`);
  }

  const payload = await res.json();
  const entries = Array.isArray(payload.data) ? payload.data : [];
  const uk = entries.find((item) => item?.data?.languageId === 'uk')?.data;
  if (!uk) {
    return null;
  }

  return {
    translation: Math.round(Number(uk.translationProgress ?? 0)),
    approval: Math.round(Number(uk.approvalProgress ?? 0)),
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}

async function main() {
  const token = process.env.CROWDIN_API_TOKEN;
  const projectEntries = Object.entries(CROWDIN_PROJECTS);

  if (!token || projectEntries.length === 0) {
    console.log('Crowdin sync skipped (no CROWDIN_API_TOKEN or configured project IDs); using manual progress.');
    await fs.writeFile(OUTPUT_PATH, '{}\n', 'utf-8');
    return;
  }

  const snapshot = {};
  for (const [slug, projectId] of projectEntries) {
    try {
      const progress = await fetchProjectProgress(projectId, token);
      if (progress) {
        snapshot[slug] = progress;
        console.log(`Crowdin synced ${slug}: ${progress.translation}% translated, ${progress.approval}% approved`);
      }
    } catch (error) {
      console.warn(`Crowdin sync failed for ${slug}, falling back to manual progress:`, error.message);
    }
  }

  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf-8');
}

await main();
