// B4WeMeet thin worker (spec §6, post-pivot).
//
// Responsibilities, in order:
//  1. /_a/* analytics proxy. Uses the ANALYTICS service binding when it is
//     present, otherwise the ANALYTICS_ORIGIN runtime variable, otherwise
//     503. No analytics hostname is hardcoded.
//  2. Retired routes from the hosted-profile era (/api/*, /create, /manage,
//     and any single- or two-segment path that is not a real page or asset)
//     return 410 Gone — the Durable Object system is detached and gone.
//  3. Markdown negotiation: pages in MARKDOWN_PAGE_PATHS serve their
//     build-time .md mirror on Accept: text/markdown, and at the mirror
//     path directly, with agent-discovery Link headers on HTML responses.
//  4. Everything else is served from the static Astro build (ASSETS).
//  5. Security headers on every response except the analytics proxy.

import { MARKDOWN_PAGE_PATHS, mirrorPathFor } from './markdown';
import { resolveAffiliateDestination } from '../src/data/affiliates';

interface Env {
  ASSETS: Fetcher;
  /** Service binding to the analytics worker. Declared in wrangler.jsonc. */
  ANALYTICS?: Fetcher;
  /** Optional runtime origin. Not set in the repo; never a hardcoded host. */
  ANALYTICS_ORIGIN?: string;
}

const securityHeaders = (request: Request) => {
  const isEmbed = new URL(request.url).searchParams.get('embed') === '1';
  const frameAncestors = isEmbed ? '*' : "'self'";
  return {
    'Content-Security-Policy': [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      `frame-ancestors ${frameAncestors}`,
      "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
      "connect-src 'self' https://cloudflareinsights.com",
      "img-src 'self' data: https:",
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self' data:",
      "form-action 'self'",
      'upgrade-insecure-requests',
    ].join('; '),
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), geolocation=(), microphone=()',
  } as Record<string, string>;
};

const withHeaders = (response: Response, request: Request, extra: Record<string, string> = {}) => {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(securityHeaders(request))) headers.set(name, value);
  for (const [name, value] of Object.entries(extra)) headers.set(name, value);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};

const GONE_BODY = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>Page retired | B4WeMeet</title></head>
<body><main>
<h1>This page has been retired</h1>
<p>B4WeMeet used to host intro pages at addresses like this one. Hosted intro pages were retired in November 2026, when B4WeMeet became a private, on-device interview prep tool — nothing is hosted here
any more, and the old profile data has been deleted.</p>
<p><a href="/">Go to B4WeMeet — interview prep that never leaves your device</a></p>
</main></body></html>`;

const gone = (request: Request) =>
  withHeaders(
    new Response(GONE_BODY, {
      status: 410,
      headers: { 'content-type': 'text/html; charset=UTF-8', 'x-robots-tag': 'noindex' },
    }),
    request,
  );

const notFound = (request: Request) =>
  withHeaders(
    new Response(
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Not found | B4WeMeet</title></head><body><main><h1>Not found</h1><p><a href="/">Go to B4WeMeet</a></p></main></body></html>',
      {
        status: 404,
        headers: { 'content-type': 'text/html; charset=UTF-8', 'x-robots-tag': 'noindex' },
      },
    ),
    request,
  );

const wantsMarkdown = (request: Request) =>
  (request.headers.get('Accept') || '').toLowerCase().includes('text/markdown');

const appendVary = (headers: Headers, value: string) => {
  const values = new Set(
    (headers.get('Vary') || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean),
  );
  values.add(value);
  headers.set('Vary', [...values].join(', '));
};

/** Paths that look like static asset files shipped in dist (not pages). */
const isAssetPath = (pathname: string) =>
  pathname.startsWith('/assets/') ||
  pathname.startsWith('/_astro/') ||
  /\.(?:css|js|mjs|map|svg|png|jpg|jpeg|gif|webp|ico|txt|xml|json|webmanifest|woff2?|ttf|otf|md)$/i.test(pathname);

// Collector script paths. /replay.js and /r are what the script uses when
// replay is enabled; the page tag does not turn replay on today.
const ANALYTICS_GET_PATHS = new Set(['/s.js', '/replay.js']);
const ANALYTICS_POST_PATHS = new Set(['/e', '/f', '/r']);

const analyticsRequest = (target: string, request: Request) => {
  const headers = new Headers(request.headers);
  headers.delete('host');
  // Same-origin requests can carry site cookies. The collector used to be
  // cross-origin, so it never received them. Do not forward them.
  headers.delete('cookie');
  const clientIp = request.headers.get('cf-connecting-ip');
  if (clientIp && !headers.has('x-forwarded-for')) {
    headers.set('x-forwarded-for', clientIp);
  }
  const method = request.method.toUpperCase();
  const init: RequestInit & { duplex?: 'half' } = {
    method,
    headers,
    redirect: 'manual',
  };
  if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
    init.body = request.body;
    init.duplex = 'half';
  }
  return new Request(target, init);
};

const proxyAnalytics = async (request: Request, env: Env, url: URL): Promise<Response> => {
  const upstreamPath = url.pathname.slice('/_a'.length) || '/';
  const method = request.method.toUpperCase();
  const allowed =
    ((method === 'GET' || method === 'HEAD') && ANALYTICS_GET_PATHS.has(upstreamPath)) ||
    ((method === 'POST' || method === 'OPTIONS') && ANALYTICS_POST_PATHS.has(upstreamPath));
  if (!allowed) return new Response('Not found', { status: 404 });

  let upstreamResponse: Response;
  if (env.ANALYTICS) {
    const upstreamUrl = new URL(`${upstreamPath}${url.search}`, 'https://analytics.internal');
    upstreamResponse = await env.ANALYTICS.fetch(analyticsRequest(upstreamUrl.toString(), request));
  } else if (env.ANALYTICS_ORIGIN) {
    const origin = env.ANALYTICS_ORIGIN.replace(/\/+$/, '');
    const upstreamUrl = new URL(`${upstreamPath}${url.search}`, `${origin}/`);
    upstreamResponse = await fetch(analyticsRequest(upstreamUrl.toString(), request));
  } else {
    return new Response('Analytics proxy unavailable', {
      status: 503,
      headers: {
        'content-type': 'text/plain; charset=utf-8',
        'cache-control': 'no-store',
      },
    });
  }

  const headers = new Headers(upstreamResponse.headers);
  headers.delete('access-control-allow-origin');
  headers.delete('set-cookie');
  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
    headers,
  });
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === '/_a' || pathname.startsWith('/_a/')) {
      return proxyAnalytics(request, env, url);
    }

    // 0. Outbound affiliate redirects: /go/<slug> -> 302 to configured partner URL.
    if (pathname.startsWith('/go/')) {
      const slug = pathname.slice('/go/'.length).replace(/\/+$/, '');
      const destination = slug && !slug.includes('/') ? resolveAffiliateDestination(slug) : null;
      if (destination) {
        return withHeaders(
          new Response(null, {
            status: 302,
            headers: {
              Location: destination,
              'Cache-Control': 'no-store',
              'X-Robots-Tag': 'noindex, nofollow',
            },
          }),
          request,
        );
      }
      return notFound(request);
    }

    // 1. Retired API surface and app routes from the profile era.
    if (pathname === '/api' || pathname.startsWith('/api/')) {
      return gone(request);
    }
    if (pathname === '/create' || pathname === '/create/' || pathname === '/manage' || pathname === '/manage/') {
      return gone(request);
    }

    const isMarkdownPage = MARKDOWN_PAGE_PATHS.includes(pathname);
    const canonicalUrl = new URL(pathname, url.origin).toString();

    // 2a. Direct mirror request: /index.md or /<page>.md for a known page.
    if (pathname.endsWith('.md')) {
      const pagePath = pathname === '/index.md' ? '/' : `${pathname.slice(0, -3)}/`;
      if (MARKDOWN_PAGE_PATHS.includes(pagePath)) {
        const asset = await env.ASSETS.fetch(new Request(new URL(pathname, url.origin), request));
        if (asset.status !== 404) {
          return withHeaders(asset, request, {
            'content-type': 'text/markdown; charset=UTF-8',
            'cache-control': 'public, max-age=300',
            Link: `<${new URL(pagePath, url.origin).toString()}>; rel="canonical"`,
          });
        }
      }
      return notFound(request);
    }

    // 2b. Content negotiation for known pages.
    if (isMarkdownPage && wantsMarkdown(request)) {
      const mirrorUrl = new URL(mirrorPathFor(pathname), url.origin);
      const asset = await env.ASSETS.fetch(new Request(mirrorUrl, request));
      if (asset.status !== 404) {
        const headers = new Headers(asset.headers);
        headers.set('content-type', 'text/markdown; charset=UTF-8');
        headers.set('cache-control', 'public, max-age=300');
        appendVary(headers, 'Accept');
        headers.set(
          'Link',
          `<${canonicalUrl}>; rel="canonical", <${mirrorUrl.toString()}>; rel="alternate"; type="text/markdown"`,
        );
        const mdResponse = new Response(asset.body, { status: 200, headers });
        return withHeaders(mdResponse, request);
      }
    }

    // 3. Static assets.
    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 404) {
      const extra: Record<string, string> = {};
      if (isMarkdownPage) {
        extra.Link = `<${new URL(mirrorPathFor(pathname), url.origin).toString()}>; rel="alternate"; type="text/markdown"`;
        extra.Vary = 'Accept';
      }
      return withHeaders(asset, request, extra);
    }

    // 4. Unknown paths: retired profile-style routes are 410, the rest 404.
    const parts = pathname.split('/').filter(Boolean);
    if (
      !isAssetPath(pathname) &&
      parts.length >= 1 &&
      parts.length <= 2 &&
      !pathname.startsWith('/templates/') &&
      !pathname.startsWith('/tools/')
    ) {
      return gone(request);
    }
    return notFound(request);
  },
};
