import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES } from '../src/lib/pages';

// Verifies the built site (dist/) against the launch requirements.
// Requires `bun run build` first (CI runs build before tests via `bun run check`).
const DIST = join(import.meta.dir, '..', 'dist');
const read = (path: string) => readFileSync(join(DIST, path), 'utf8');

describe('built pages', () => {
  test('every registered page was built', () => {
    for (const page of PAGES) {
      const file = page.path === '/' ? 'index.html' : join(page.path, 'index.html');
      expect(existsSync(join(DIST, file))).toBe(true);
    }
  });

  test('sitemap lists exactly the registered pages with trailing slashes', () => {
    const sitemap = read('sitemap.xml');
    for (const page of PAGES) {
      expect(sitemap).toContain(`<loc>https://b4wemeet.app${page.path}</loc>`);
    }
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs.length).toBe(PAGES.length);
    for (const loc of locs) {
      expect(loc.endsWith('/')).toBe(true);
    }
  });

  test('IndexNow key file is shipped in dist', () => {
    const key = 'd380055aab7c89626f773fcf2907eccc';
    expect(existsSync(join(DIST, `${key}.txt`))).toBe(true);
    expect(read(`${key}.txt`).trim()).toBe(key);
  });

  test('homepage carries Organization JSON-LD linked from WebSite publisher', () => {
    const html = read('index.html');
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
      (m) => JSON.parse(m[1]) as Record<string, unknown>,
    );
    const org = blocks.find((b) => b['@type'] === 'Organization');
    const site = blocks.find((b) => b['@type'] === 'WebSite');
    expect(org).toBeDefined();
    expect(org!['@id']).toBe('https://b4wemeet.app/#organization');
    expect(org!.name).toBe('B4WeMeet');
    expect(site).toBeDefined();
    expect(site!.publisher).toEqual({ '@id': 'https://b4wemeet.app/#organization' });
  });

  test('about page ships with AboutPage JSON-LD and footer link', () => {
    const html = read(join('about', 'index.html'));
    expect(html).toContain('<h1>About B4WeMeet</h1>');
    expect(html).toContain('"@type":"AboutPage"');
    const home = read('index.html');
    expect(home).toContain('href="/about/"');
  });

  test('follow-up guide has Quick answer with 3 citations and Article dateModified', () => {
    const html = read(join('how-to-follow-up-after-an-interview', 'index.html'));
    expect(html).toContain('<strong>Quick answer:</strong>');
    expect(html).toContain('Last reviewed: December 18, 2026');
    expect(html).toContain('https://www.indeed.com/career-advice/interviewing/how-long-to-wait-after-interview');
    expect(html).toContain('https://www.glassdoor.com/blog/guide/interview-follow-up-email/');
    expect(html).toContain('https://www.roberthalf.com/gb/en/insights/finding-a-job/how-to-follow-up-after-an-interview-email-templates-and-advice-to-increase-your-success');
    expect(html).toContain('"dateModified":"2026-12-18"');
  });

  test('nursing pages are split by intent with bidirectional top links', () => {
    const askHtml = read(join('questions-to-ask-in-a-nursing-interview', 'index.html'));
    expect(askHtml).toContain('<title>Questions to Ask in a Nursing Interview (Unit, Staffing, Orientation) | B4WeMeet</title>');
    expect(askHtml).toContain('<h1>Questions to ask in a nursing interview</h1>');
    expect(askHtml).toContain('href="/nursing-interview-questions/"');
    const qHtml = read(join('nursing-interview-questions', 'index.html'));
    expect(qHtml).toContain('href="/questions-to-ask-in-a-nursing-interview/"');
  });

  test('robots.txt carries the Content-Signal and sitemap', () => {
    const robots = read('robots.txt');
    expect(robots).toContain('Content-Signal: ai-train=no, search=yes, ai-input=yes');
    expect(robots).toContain('Sitemap: https://b4wemeet.app/sitemap.xml');
  });

  test('landing has the required headline, Dataflare tag and manifest link', () => {
    const html = read('index.html');
    expect(html).toContain('Interview prep that never leaves your device');
    expect(html).toContain('src="/_a/s.js"');
    expect(html).toContain('data-project="b4wemeet"');
    expect(html).toContain('data-persistence="cookieless"');
    expect(html).not.toContain('workers' + '.dev');
    expect(html).not.toContain('glass-' + 'portfolio');
    expect(html).toContain('rel="manifest"');
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('property="og:image" content="https://b4wemeet.app/og-b4wemeet.png"');
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
    expect(existsSync(join(DIST, 'og-b4wemeet.png'))).toBe(true);
  });

  test('privacy page carries the §7.4 transparency sentence', () => {
    const html = read(join('privacy', 'index.html'));
    expect(html).toContain('retired in November 2026');
    expect(html).toContain('Dataflare');
    expect(html).not.toContain('Durable Object');
    expect(html.toLowerCase()).not.toContain('visitor password');
  });

  test('PWA assets shipped: manifest icons and a versioned service worker', () => {
    for (const icon of ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png']) {
      expect(existsSync(join(DIST, icon))).toBe(true);
    }
    const sw = read('sw.js');
    expect(sw).toMatch(/const CACHE = 'b4wemeet-v\d+';/);
    expect(sw).toContain("pathname.startsWith('/_a/')");
    const manifest = JSON.parse(read('manifest.webmanifest')) as { icons: { src: string }[] };
    expect(manifest.icons.map((i) => i.src)).toContain('/icon-maskable-512.png');
  });

  test('no page references the retired profile system', () => {
    for (const page of PAGES) {
      const file = page.path === '/' ? 'index.html' : join(page.path, 'index.html');
      const html = read(file);
      expect(html).not.toContain('/api/profiles');
      expect(html).not.toContain('management token');
    }
  });
});

describe('FAQ JSON-LD parity', () => {
  const decode = (s: string) =>
    s
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  const stripTags = (html: string) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');

  test('every FAQ in JSON-LD appears as visible Q&A on the same page', () => {
    let pagesWithFaq = 0;
    for (const page of PAGES) {
      const file = page.path === '/' ? 'index.html' : join(page.path, 'index.html');
      const html = read(file);
      const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
        (m) => m[1],
      );
      const text = stripTags(html);
      for (const block of blocks) {
        const data = JSON.parse(block) as { '@type'?: string; mainEntity?: { name: string }[] };
        if (data['@type'] !== 'FAQPage') continue;
        pagesWithFaq++;
        expect(data.mainEntity!.length).toBeGreaterThan(0);
        for (const entity of data.mainEntity!) {
          expect(text).toContain(entity.name.replace(/\s+/g, ' '));
        }
      }
    }
    // Landing, privacy, role pages, guide pages and all template detail pages carry FAQs.
    expect(pagesWithFaq).toBeGreaterThanOrEqual(22);
  });

  test('every template detail page carries FAQPage JSON-LD', () => {
    const templateDetailPages = PAGES.filter((p) => p.path.startsWith('/templates/') && p.path !== '/templates/');
    expect(templateDetailPages.length).toBeGreaterThanOrEqual(10);
    for (const page of templateDetailPages) {
      const html = read(join(page.path, 'index.html'));
      const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
        (m) => JSON.parse(m[1]) as { '@type'?: string; mainEntity?: unknown[] },
      );
      const faqBlock = blocks.find((b) => b['@type'] === 'FAQPage');
      expect(faqBlock).toBeDefined();
      expect(faqBlock!.mainEntity!.length).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('BreadcrumbList JSON-LD', () => {
  test('every non-root page carries valid BreadcrumbList JSON-LD', () => {
    for (const page of PAGES) {
      if (page.path === '/') continue;
      const html = read(join(page.path, 'index.html'));
      const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
        (m) => JSON.parse(m[1]) as { '@type'?: string; itemListElement?: { position: number; item: string }[] },
      );
      const crumb = blocks.find((b) => b['@type'] === 'BreadcrumbList');
      expect(crumb).toBeDefined();
      const items = crumb!.itemListElement!;
      if (page.path.startsWith('/templates/') && page.path !== '/templates/') {
        expect(items.length).toBe(3);
        expect(items[1].item).toBe('https://b4wemeet.app/templates/');
      } else if (page.path.startsWith('/tools/') && page.path !== '/tools/') {
        expect(items.length).toBe(3);
        expect(items[1].item).toBe('https://b4wemeet.app/tools/');
      } else {
        expect(items.length).toBe(2);
      }
      expect(items[0].item).toBe('https://b4wemeet.app/');
      expect(items[items.length - 1].item).toBe(`https://b4wemeet.app${page.path}`);
    }
  });
});
