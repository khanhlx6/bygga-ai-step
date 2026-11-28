import { connection } from "next/server";
import { ipOf, rateLimited } from "@/lib/together";

/**
 * Vietnamese speech, free: a thin proxy to Google Translate's own read-aloud
 * voice. The browser never talks to Google directly, so there is no key, nothing
 * is billed and the page's CSP stays closed. Same guard rails as the paid voice
 * route: our own pages only, one short line per request, a rate limit per
 * address, and a long cache so a repeated step costs nothing.
 */

const MAX = 300;

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

export async function GET(req: Request) {
  await connection();
  // only the app's own pages, which always say so: not other sites using it as a free voice
  if (req.headers.get("sec-fetch-site") !== "same-origin") return Response.json({ error: "forbidden" }, { status: 403 });
  const q = (new URL(req.url).searchParams.get("t") ?? new URL(req.url).searchParams.get("q") ?? "").replace(/\s+/g, " ").trim();
  // a line cut mid-word sounds wrong, so a long one is cut at the last space before the limit
  const text = q.length > MAX ? q.slice(0, q.slice(0, MAX).lastIndexOf(" ") || MAX).trim() : q;
  if (!text) return Response.json({ error: "bad text" }, { status: 400 });
  if (rateLimited(ipOf(req) + ":tts-vi", 80)) return Response.json({ error: "slow down" }, { status: 429 });

  const upstream = `https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&q=${encodeURIComponent(text)}`;
  let res: Response;
  try {
    res = await fetch(upstream, {
      headers: { "User-Agent": UA, Referer: "https://translate.google.com/", Accept: "audio/mpeg,*/*" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch (e) {
    console.error("[tts-vi]", (e as Error).message);
    return Response.json({ error: "failed" }, { status: 502 });
  }
  // a 200 that isn't audio is Google turning us away; the browser must not cache that as a voice
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok || !res.body || !/^audio\//i.test(type)) {
    console.error("[tts-vi]", res.status, type);
    return Response.json({ error: "failed" }, { status: 502 });
  }

  return new Response(res.body, {
    headers: {
      "Content-Type": type.startsWith("audio/") ? type : "audio/mpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
      "CDN-Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
