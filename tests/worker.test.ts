import { describe, expect, test } from 'bun:test';
import worker from '../worker/index';

// Fake ASSETS binding: serves a fixed set of "built" files, 404 otherwise.
const FILES: Record<string, string> = {
  '/': '<html>home</html>',
  '/index.html': '<html>home</html>',
  '/common-interview-questions/': '<html>questions</html>',
  '/common-interview-questions/index.html': '<html>questions</html>',
  '/common-interview-questions.md': '# Common Interview Questions\n\nMirror body',
  '/index.md': '# B4WeMeet\n\nHome mirror',
  '/robots.txt': 'User-agent: *',
};

const env = {
  ASSETS: {
    fetch: async (input: RequestInfo | URL) => {
      const url = new URL(typeof input === 'string' ? input : input instanceof URL ? input : input.url);
      const body = FILES[url.pathname];
      if (body === undefined) return new Response('not found', { status: 404 });
      return new Response(body, { status: 200, headers: { 'content-type': 'text/html' } });
    },
  } as unknown as Fetcher,
};

const get = (path: string, headers: Record<string, string> = {}) =>
  worker.fetch(new Request(`https://b4wemeet.app${path}`, { headers }), env);

describe('retired routes return 410 Gone', () => {
  test('/api/* is gone', async () => {
    expect((await get('/api/health')).status).toBe(410);
    expect((await get('/api/profiles/availability/steve')).status).toBe(410);
  });
  test('/create and /manage are gone', async () => {
    expect((await get('/create')).status).toBe(410);
    expect((await get('/manage')).status).toBe(410);
  });
  test('a profile URL is gone, with the retirement explanation', async () => {
    const res = await get('/steve-thoms');
    expect(res.status).toBe(410);
    expect(await res.text()).toContain('retired in November 2026');
  });
  test('a profile edit URL is gone', async () => {
    expect((await get('/steve-thoms/edit')).status).toBe(410);
  });
});

describe('live routes', () => {
  test('a known page serves its asset with security headers', async () => {
    const res = await get('/common-interview-questions/');
    expect(res.status).toBe(200);
    const csp = res.headers.get('Content-Security-Policy') || '';
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com");
    expect(csp).toContain("connect-src 'self' https://cloudflareinsights.com");
    expect(csp).not.toContain('workers' + '.dev');
    expect(csp).not.toContain('glass-' + 'portfolio');
    expect(res.headers.get('Strict-Transport-Security')).toContain('max-age=31536000');
    expect(res.headers.get('Link')).toContain('rel="alternate"; type="text/markdown"');
  });

  test('Accept: text/markdown negotiates the mirror', async () => {
    const res = await get('/common-interview-questions/', { Accept: 'text/markdown' });
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toContain('text/markdown');
    expect(await res.text()).toContain('Mirror body');
  });

  test('the mirror path serves markdown directly', async () => {
    const res = await get('/common-interview-questions.md');
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toContain('text/markdown');
  });

  test('/index.md serves the home mirror', async () => {
    const res = await get('/index.md');
    expect(res.status).toBe(200);
    expect(await res.text()).toContain('Home mirror');
  });

  test('a deep unknown path is a plain 404, not a 410', async () => {
    expect((await get('/some/deep/unknown/path')).status).toBe(404);
  });
});

describe('analytics proxy', () => {
  const calls: { url: string; method: string; body: string; forwardedFor: string | null; cookie: string | null }[] = [];
  const analytics = {
    fetch: async (input: RequestInfo | URL) => {
      const request = input instanceof Request ? input : new Request(input);
      calls.push({
        url: request.url,
        method: request.method,
        body: await request.text(),
        forwardedFor: request.headers.get('x-forwarded-for'),
        cookie: request.headers.get('cookie'),
      });
      return new Response('collector', {
        status: 200,
        headers: {
          'content-type': 'text/javascript',
          'set-cookie': 'a=b',
          'access-control-allow-origin': '*',
        },
      });
    },
  } as unknown as Fetcher;

  const bound = { ...env, ANALYTICS: analytics };

  test('GET /_a/s.js is forwarded to the binding and stripped of cookies', async () => {
    calls.length = 0;
    const res = await worker.fetch(
      new Request('https://b4wemeet.app/_a/s.js?v=1', {
        headers: { 'cf-connecting-ip': '203.0.113.5', cookie: 'session=secret' },
      }),
      bound,
    );
    expect(res.status).toBe(200);
    expect(await res.text()).toBe('collector');
    expect(res.headers.get('set-cookie')).toBeNull();
    expect(res.headers.get('access-control-allow-origin')).toBeNull();
    expect(res.headers.get('content-type')).toContain('text/javascript');
    expect(res.headers.get('Content-Security-Policy')).toBeNull();
    expect(calls).toEqual([
      {
        url: 'https://analytics.internal/s.js?v=1',
        method: 'GET',
        body: '',
        forwardedFor: '203.0.113.5',
        cookie: null,
      },
    ]);
  });

  test('replay and ingest paths are forwarded, unknown paths are not', async () => {
    calls.length = 0;
    expect((await worker.fetch(new Request('https://b4wemeet.app/_a/replay.js'), bound)).status).toBe(200);
    const post = await worker.fetch(
      new Request('https://b4wemeet.app/_a/e', { method: 'POST', body: '{"project":"b4wemeet"}' }),
      bound,
    );
    expect(post.status).toBe(200);
    expect((await worker.fetch(new Request('https://b4wemeet.app/_a/f', { method: 'POST', body: '{}' }), bound)).status).toBe(200);
    expect((await worker.fetch(new Request('https://b4wemeet.app/_a/r', { method: 'POST', body: '{}' }), bound)).status).toBe(200);
    expect((await worker.fetch(new Request('https://b4wemeet.app/_a/other'), bound)).status).toBe(404);
    expect((await worker.fetch(new Request('https://b4wemeet.app/_a'), bound)).status).toBe(404);
    expect(calls.map((call) => `${call.method} ${new URL(call.url).pathname}`)).toEqual([
      'GET /replay.js',
      'POST /e',
      'POST /f',
      'POST /r',
    ]);
    expect(calls[1].body).toBe('{"project":"b4wemeet"}');
  });

  test('missing binding and origin returns 503', async () => {
    const res = await get('/_a/s.js');
    expect(res.status).toBe(503);
    expect(await res.text()).toBe('Analytics proxy unavailable');
    expect(res.headers.get('cache-control')).toBe('no-store');
  });

  test('ANALYTICS_ORIGIN is used only when the binding is absent', async () => {
    const original = globalThis.fetch;
    let seen = '';
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      seen = input instanceof Request ? input.url : input instanceof URL ? input.href : String(input);
      return new Response('from-origin', { status: 200 });
    }) as typeof fetch;
    try {
      const res = await worker.fetch(new Request('https://b4wemeet.app/_a/s.js'), {
        ...env,
        ANALYTICS_ORIGIN: 'https://analytics.example/ignored/',
      });
      expect(res.status).toBe(200);
      expect(await res.text()).toBe('from-origin');
      expect(seen).toBe('https://analytics.example/s.js');
    } finally {
      globalThis.fetch = original;
    }
  });
});
