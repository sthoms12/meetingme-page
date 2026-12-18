import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { AFFILIATE_TOOLS, resolveAffiliateDestination } from '../src/data/affiliates';
import { COMPARISON_GUIDES } from '../src/data/comparisons';
import worker from '../worker/index';

const DIST = join(import.meta.dir, '..', 'dist');
const read = (path: string) => readFileSync(join(DIST, path), 'utf8');

const env = {
  ASSETS: {
    fetch: async () => new Response('not found', { status: 404 }),
  } as unknown as Fetcher,
};

const get = (path: string) => worker.fetch(new Request(`https://b4wemeet.app${path}`), env);

describe('affiliate registry & /go/ redirects', () => {
  test('all affiliate slugs are unique and resolve to valid HTTPS URLs', () => {
    const slugs = new Set<string>();
    for (const tool of AFFILIATE_TOOLS) {
      expect(slugs.has(tool.slug)).toBe(false);
      slugs.add(tool.slug);
      const dest = resolveAffiliateDestination(tool.slug);
      expect(dest).not.toBeNull();
      expect(dest!.startsWith('https://')).toBe(true);
    }
    expect(AFFILIATE_TOOLS.length).toBeGreaterThanOrEqual(18);
  });

  test('worker /go/<slug> returns 302 with noindex, nofollow and no-store', async () => {
    for (const tool of AFFILIATE_TOOLS) {
      const res = await get(`/go/${tool.slug}`);
      expect(res.status).toBe(302);
      expect(res.headers.get('Location')).toBe(resolveAffiliateDestination(tool.slug));
      expect(res.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');
      expect(res.headers.get('Cache-Control')).toBe('no-store');
    }
  });

  test('unknown /go/ slug returns 404 (not 410)', async () => {
    expect((await get('/go/does-not-exist')).status).toBe(404);
    expect((await get('/go/nested/path')).status).toBe(404);
  });

  test('Amazon /go/ redirects include the Amazon Associates tag', async () => {
    const amazonTools = AFFILIATE_TOOLS.filter((t) => t.officialUrl.includes('amazon.com'));
    expect(amazonTools.length).toBeGreaterThanOrEqual(4);
    for (const tool of amazonTools) {
      const res = await get(`/go/${tool.slug}`);
      expect(res.status).toBe(302);
      const loc = new URL(res.headers.get('Location')!);
      expect(loc.searchParams.get('tag')).toBe('tt-beforewemeet-20');
    }
  });
});

import { PAGES } from '../src/lib/pages';

describe('comparison pages & FTC compliance', () => {
  test('every comparison page carries FTC disclosure, ItemList JSON-LD, and sponsored /go/ links', () => {
    for (const guide of COMPARISON_GUIDES) {
      const html = read(join(guide.pagePath, 'index.html'));
      expect(html).toContain('Reader-supported:');
      expect(html).toContain('may earn a commission at no extra cost');
      expect(html).toContain('/terms/#affiliate-disclosure');
      expect(html).toContain('"@type":"ItemList"');
      for (const slug of guide.toolSlugs) {
        expect(html).toContain(`href="/go/${slug}"`);
      }
    }
  });

  test('every page across the entire site with /go/ links has rel=sponsored and plain-English FTC disclosure', () => {
    let pagesWithAffiliateLinks = 0;
    for (const page of PAGES) {
      const file = page.path === '/' ? 'index.html' : join(page.path, 'index.html');
      const html = read(file);
      const goLinks = [...html.matchAll(/<a[^>]+href="\/go\/[^"]+"[^>]*>/g)].map((m) => m[0]);
      if (goLinks.length === 0) continue;
      pagesWithAffiliateLinks++;
      for (const link of goLinks) {
        expect(link).toContain('rel="sponsored noopener noreferrer"');
      }
      expect(html).toContain('may earn a commission at no extra cost');
      expect(html).toContain('/terms/#affiliate-disclosure');
    }
    expect(pagesWithAffiliateLinks).toBeGreaterThanOrEqual(25);
  });

  test('robots.txt disallows /go/ affiliate redirect paths', () => {
    const robots = read('robots.txt');
    expect(robots).toContain('Disallow: /go/');
  });

  test('terms page carries #affiliate-disclosure section', () => {
    const html = read(join('terms', 'index.html'));
    expect(html).toContain('id="affiliate-disclosure"');
    expect(html).toContain('Amazon Associate');
  });
});
