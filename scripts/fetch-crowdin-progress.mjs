import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const SYNC_CONFIG_PATH = path.resolve('src/data/project-sync.json');
const OUTPUT_PATH = path.resolve('src/data/crowdin-progress.json');
const TODAY = new Date().toISOString().slice(0, 10);

async function loadSyncConfig() {
  const raw = await fs.readFile(SYNC_CONFIG_PATH, 'utf-8');
  return JSON.parse(raw);
}

function clampPercent(value) {
  return Math.max(0, Math.min(100, value));
}

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf-8');
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function parseServiceAccountCredentials(rawValue) {
  const trimmed = rawValue.trim();
  const jsonText = trimmed.startsWith('{')
    ? trimmed
    : Buffer.from(trimmed, 'base64').toString('utf-8');
  const parsed = JSON.parse(jsonText);
  if (!parsed.client_email || !parsed.private_key) {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON is missing client_email or private_key');
  }
  return parsed;
}

async function getGoogleAccessToken(credentials) {
  const tokenUri = credentials.token_uri || 'https://oauth2.googleapis.com/token';
  const now = Math.floor(Date.now() / 1000);

  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: credentials.client_email,
      scope: 'https://www.googleapis.com/auth/spreadsheets.readonly',
      aud: tokenUri,
      iat: now,
      exp: now + 3600,
    }),
  );

  const signingInput = `${header}.${payload}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = base64UrlEncode(signer.sign(credentials.private_key));
  const assertion = `${signingInput}.${signature}`;

  const body = new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion,
  });

  const res = await fetch(tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google OAuth HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  if (!data.access_token) {
    throw new Error('Google OAuth response missing access_token');
  }
  return data.access_token;
}

function parsePercentageCell(raw) {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    // Ratio formulas like COUNTIFS/COUNTIF return 0..1 under UNFORMATTED_VALUE
    if (raw >= 0 && raw <= 1) {
      return clampPercent(Math.round(raw * 100));
    }
    return clampPercent(Math.round(raw));
  }

  if (typeof raw === 'string') {
    const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
    const hasPercentSign = cleaned.endsWith('%');
    const numeric = Number(hasPercentSign ? cleaned.slice(0, -1) : cleaned);
    if (!Number.isFinite(numeric)) {
      return null;
    }
    if (!hasPercentSign && numeric >= 0 && numeric <= 1) {
      return clampPercent(Math.round(numeric * 100));
    }
    return clampPercent(Math.round(numeric));
  }

  return null;
}

async function fetchGoogleSheetTextures(config, accessToken) {
  const encodedRange = encodeURIComponent(config.range);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${encodedRange}?valueRenderOption=UNFORMATTED_VALUE`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Sheets API HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }

  const payload = await res.json();
  const cellValue = payload?.values?.[0]?.[0];
  const percent = parsePercentageCell(cellValue);
  if (percent === null) {
    throw new Error(`Unexpected cell value in ${config.range}: ${JSON.stringify(cellValue)}`);
  }
  return percent;
}

async function resolveCrowdinProjectIds(token) {
  const map = new Map();
  const url = 'https://api.crowdin.com/api/v2/projects?hasManagerAccess=0&limit=500';
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(`Crowdin projects list HTTP ${res.status}`);
  }

  const payload = await res.json();
  const items = Array.isArray(payload.data) ? payload.data : [];
  for (const item of items) {
    const identifier = item?.data?.identifier;
    const id = item?.data?.id;
    if (identifier && typeof id === 'number') {
      map.set(identifier, id);
    }
  }
  return map;
}

async function fetchCrowdinProgress(projectId, languageId, token) {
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
  const lang = entries.find((item) => item?.data?.languageId === languageId)?.data;
  if (!lang) {
    return null;
  }

  return {
    translation: clampPercent(Math.round(Number(lang.translationProgress ?? 0))),
    approval: clampPercent(Math.round(Number(lang.approvalProgress ?? 0))),
  };
}

function mergeEntry(snapshot, slug, patch) {
  snapshot[slug] = {
    ...(snapshot[slug] || {}),
    ...patch,
    updatedAt: TODAY,
  };
}

async function main() {
  const syncConfig = await loadSyncConfig();
  const snapshot = {};

  const crowdinEntries = Object.entries(syncConfig)
    .filter(([, cfg]) => cfg && cfg.crowdin)
    .map(([slug, cfg]) => {
      const envKey = cfg.crowdin.projectIdEnv;
      const envId = envKey && process.env[envKey] ? Number(process.env[envKey]) : undefined;
      return [
        slug,
        {
          identifier: cfg.crowdin.identifier,
          projectId: cfg.crowdin.projectId ?? envId,
          languageId: cfg.crowdin.languageId || 'uk',
        },
      ];
    });

  const sheetEntries = Object.entries(syncConfig)
    .filter(([, cfg]) => cfg && cfg.googleSheets)
    .map(([slug, cfg]) => [slug, cfg.googleSheets]);

  // 1. Crowdin sync (translation & approval)
  const crowdinToken = process.env.CROWDIN_API_TOKEN;

  if (!crowdinToken || crowdinEntries.length === 0) {
    console.log('Crowdin sync skipped (no CROWDIN_API_TOKEN); using manual translation/approval.');
  } else {
    let identifierMap = null;
    const needsLookup = crowdinEntries.some(([, cfg]) => !cfg.projectId);
    if (needsLookup) {
      try {
        identifierMap = await resolveCrowdinProjectIds(crowdinToken);
      } catch (error) {
        console.warn('Crowdin project list lookup failed:', error.message);
      }
    }

    for (const [slug, cfg] of crowdinEntries) {
      try {
        const projectId = cfg.projectId || identifierMap?.get(cfg.identifier);
        if (!projectId) {
          console.warn(
            `Crowdin project "${cfg.identifier}" not found for ${slug}; falling back to manual progress.`,
          );
          continue;
        }
        const progress = await fetchCrowdinProgress(projectId, cfg.languageId, crowdinToken);
        if (progress) {
          mergeEntry(snapshot, slug, progress);
          console.log(
            `Crowdin synced ${slug} (ID ${projectId}): ${progress.translation}% translated, ${progress.approval}% approved`,
          );
        }
      } catch (error) {
        console.warn(`Crowdin sync failed for ${slug}, falling back to manual progress:`, error.message);
      }
    }
  }

  // 2. Google Sheets sync (textures via Service Account)
  const googleSaRaw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;

  if (!googleSaRaw || sheetEntries.length === 0) {
    console.log('Google Sheets sync skipped (no GOOGLE_SERVICE_ACCOUNT_JSON); using manual textures.');
  } else {
    try {
      const credentials = parseServiceAccountCredentials(googleSaRaw);
      const accessToken = await getGoogleAccessToken(credentials);

      for (const [slug, cfg] of sheetEntries) {
        try {
          const textures = await fetchGoogleSheetTextures(cfg, accessToken);
          mergeEntry(snapshot, slug, { textures });
          console.log(`Google Sheets synced ${slug} (${cfg.range}): ${textures}% textures`);
        } catch (error) {
          console.warn(`Google Sheets sync failed for ${slug}, falling back to manual textures:`, error.message);
        }
      }
    } catch (error) {
      console.warn('Google Sheets auth failed, falling back to manual textures:', error.message);
    }
  }

  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf-8');
}

await main();
