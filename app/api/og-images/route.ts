import { NextRequest, NextResponse } from "next/server";

const ogImageCache = new Map<string, { imageUrl: string | null; fetchedAt: number }>();
const OG_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
const activeFetches = new Map<string, Promise<string | null>>();

async function fetchOgImage(url: string): Promise<string | null> {
  const cached = ogImageCache.get(url);
  if (cached && Date.now() - cached.fetchedAt < OG_CACHE_TTL) {
    return cached.imageUrl;
  }

  const existing = activeFetches.get(url);
  if (existing) return existing;

  const fetchPromise = (async () => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; EverperformBot/1.0)",
          "Accept": "text/html",
        },
        redirect: "follow",
      });
      clearTimeout(timeout);

      if (!response.ok) {
        ogImageCache.set(url, { imageUrl: null, fetchedAt: Date.now() });
        return null;
      }

      const html = await response.text();
      const ogMatch = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i)
        || html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*property=["']og:image["']/i);

      let imageUrl = ogMatch ? ogMatch[1] : null;

      if (!imageUrl) {
        const twitterMatch = html.match(/<meta[^>]*name=["']twitter:image["'][^>]*content=["']([^"']+)["']/i)
          || html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*name=["']twitter:image["']/i);
        imageUrl = twitterMatch ? twitterMatch[1] : null;
      }

      if (imageUrl && imageUrl.startsWith("/")) {
        const urlObj = new URL(url);
        imageUrl = `${urlObj.origin}${imageUrl}`;
      }

      ogImageCache.set(url, { imageUrl, fetchedAt: Date.now() });
      return imageUrl;
    } catch {
      ogImageCache.set(url, { imageUrl: null, fetchedAt: Date.now() });
      return null;
    } finally {
      activeFetches.delete(url);
    }
  })();

  activeFetches.set(url, fetchPromise);
  return fetchPromise;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { urls } = body as { urls: string[] };
    if (!Array.isArray(urls) || urls.length === 0) {
      return NextResponse.json({ error: "urls array required" }, { status: 400 });
    }

    const limitedUrls = urls.slice(0, 50).filter((u: string) => {
      try {
        const parsed = new URL(u);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    });
    const results: Record<string, string | null> = {};

    await Promise.all(
      limitedUrls.map(async (url: string) => {
        results[url] = await fetchOgImage(url);
      })
    );

    return NextResponse.json(results);
  } catch (error) {
    console.error("OG image fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch images" }, { status: 500 });
  }
}
