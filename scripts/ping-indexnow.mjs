import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const HOST = 'b4wemeet.app';
const KEY = 'd380055aab7c89626f773fcf2907eccc';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

if (process.env.SKIP_INDEXNOW === '1') {
  console.log('IndexNow ping skipped (SKIP_INDEXNOW=1).');
  process.exit(0);
}

const sitemapPath = join(process.cwd(), 'dist', 'sitemap.xml');
const sitemap = readFileSync(sitemapPath, 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error('IndexNow ping aborted: no <loc> URLs found in dist/sitemap.xml.');
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

if (res.status === 200 || res.status === 202) {
  console.log(`IndexNow ping succeeded (${res.status}) for ${urlList.length} URLs.`);
} else {
  const body = await res.text().catch(() => '');
  console.error(`IndexNow ping failed (${res.status}): ${body}`);
  process.exit(1);
}
