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
});

describe('comparison pages & FTC compliance', () => {
  test('every comparison page carries FTC disclosure, ItemList JSON-LD, and sponsored /go/ links', () => {
    for (const guide of COMPARISON_GUIDES) {
      const html = read(join(guide.pagePath, 'index.html'));
      expect(html).toContain('Reader-supported:');
      expect(html).toContain('/terms/#affiliate-disclosure');
      expect(html).toContain('"@type":"ItemList"');
      for (const slug of guide.toolSlugs) {
        expect(html).toContain(`href="/go/${slug}"`);
      }
      const goLinks = [...html.matchAll(/<a[^>]+href="\/go\/[^"]+"[^>]*>/g)].map((m) => m[0]);
      expect(goLinks.length).toBeGreaterThanOrEqual(guide.toolSlugs.length);
      for (const link of goLinks) {
        expect(link).toContain('rel="sponsored noopener noreferrer"');
      }
    }
  });

  test('terms page carries #affiliate-disclosure section', () => {
    const html = read(join('terms', 'index.html'));
    expect(html).toContain('id="affiliate-disclosure"');
    expect(html).toContain('Amazon Associate');
  });
});
