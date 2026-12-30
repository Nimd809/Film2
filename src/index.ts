export interface Env {
  ASSETS: Fetcher;
  F2M_BASE_URL?: string;
  F2M_MIRRORS?: string;
  SEARCH_SORT?: string;
}

type MediaItem = {
  title: string; titleFa: string; year: string; rating: string;
  kind: "movie" | "series"; url: string; image: string; meta: string;
  dubbed: boolean; hardsub: boolean;
};
type EpisodeLink = { url: string; filename: string; season?: number; episode?: number; quality: string; version: string };

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/&nbsp;/g, " ").trim();
const strip = (s: string) => decode(s.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
const absolute = (value: string, base: string) => { try { return new URL(decode(value), base).href; } catch { return ""; } };

function settings(env: Env) {
  const base = (env.F2M_BASE_URL || "https://www.myf2ms.top").replace(/\/$/, "");
  const mirrors = (env.F2M_MIRRORS || "https://www.myf2m.info,https://www.myf2ms.top").split(",").map(x => x.trim().replace(/\/$/, "")).filter(Boolean);
  return { base, mirrors, sort: env.SEARCH_SORT || "modified_at:desc" };
}
function allowedHosts(env: Env) {
  const s = settings(env);
  return new Set([s.base, ...s.mirrors].map(x => { try { return new URL(x).hostname.toLowerCase(); } catch { return ""; } }).filter(Boolean));
}
async function siteFetch(url: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  headers.set("User-Agent", UA);
  headers.set("Accept-Language", "fa-IR,fa;q=0.9,en-US;q=0.8");
  if (!headers.has("Accept")) headers.set("Accept", "text/html,application/json;q=0.9,*/*;q=0.8");
  const res = await fetch(url, { ...init, headers, redirect: "follow", signal: AbortSignal.timeout(22000) });
  if (!res.ok) throw new Error(`Upstream returned HTTP ${res.status}`);
  return res;
}
async function search(query: string, env: Env): Promise<MediaItem[]> {
  const { base, mirrors, sort } = settings(env);
  let lastError: unknown;
  for (const host of [base, ...mirrors.filter(x => x !== base)]) {
    try {
      const endpoint = new URL("/quick-search", host);
      const body = new URLSearchParams({ q: query, sort });
      const res = await siteFetch(endpoint.href, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", "X-Requested-With": "XMLHttpRequest", "Referer": host + "/" },
        body
      });
      const raw = await res.text();
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const items = parsed.filter(x => x && typeof x === "object" && x.url).map((x): MediaItem => ({
          title: strip(String(x.title || "")), titleFa: strip(String(x.title_fa || "")),
          year: String(x.year || ""), rating: String(x.rating || ""),
          kind: x.type === "series" ? "series" : "movie",
          url: absolute(String(x.url), host + "/"), image: absolute(String(x.image || ""), host + "/"),
          meta: strip(String(x.meta_data || "")), dubbed: Boolean(x.is_dubbled), hardsub: Boolean(x.is_hardsub)
        })).filter(x => x.url);
        if (items.length) return items;
      }
    } catch (e) { lastError = e; }
  }
  // HTML search is the same fallback used by the original CLI.
  for (const host of [base, ...mirrors.filter(x => x !== base)]) {
    try {
      const u = new URL("/", host); u.searchParams.set("s", query);
      const html = await (await siteFetch(u.href)).text();
      const cards = [...html.matchAll(/<article\b[^>]*class=["'][^"']*entry[^"']*["'][\s\S]*?<\/article>/gi)];
      const results: MediaItem[] = [];
      for (const [chunk] of cards) {
        const href = chunk.match(/<a\b[^>]*href=["']([^"']+)["'][^>]*class=["'][^"']*stretched-link/i)?.[1]
          || chunk.match(/<a\b[^>]*class=["'][^"']*stretched-link[^"']*["'][^>]*href=["']([^"']+)/i)?.[1];
        if (!href) continue;
        const title = chunk.match(/<h2\b[^>]*class=["'][^"']*entry-title[^"']*["'][^>]*>([\s\S]*?)<\/h2>/i)?.[1] || "";
        const img = chunk.match(/<img\b[^>]*(?:src|data-src)=["']([^"']+)/i)?.[1] || "";
        const url = absolute(href, host + "/");
        results.push({ title: strip(title) || url, titleFa: "", year: url.match(/-(19|20)\d{2}\/?$/)?.[0].replace(/\D/g, "") || "", rating: "", kind: /\/series\//.test(url) ? "series" : "movie", url, image: absolute(img, host + "/"), meta: "", dubbed: false, hardsub: false });
      }
      if (results.length) return results;
    } catch (e) { lastError = e; }
  }
  throw new Error(lastError instanceof Error ? lastError.message : "No results returned by Film2Media");
}
function parsePost(html: string, url: string) {
  const title = strip(html.match(/property=["']og:title["']\s+content=["']([^"']+)/i)?.[1] || html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || new URL(url).pathname.split("/").filter(Boolean).pop() || "Film");
  const poster = absolute(html.match(/property=["']og:image["']\s+content=["']([^"']+)/i)?.[1] || "", url);
  const rating = html.match(/<strong[^>]*>([\d.]+)<\/strong>\s*\/\s*10/i)?.[1] || "";
  const imdb = html.match(/imdb\.com\/title\/(tt\d+)/i)?.[1] || "";
  const links: EpisodeLink[] = [];
  const mediaRe = /https?:\/\/[^\s"'<>]+?\.(?:mkv|mp4|avi|m4v|webm|m3u8)(?:\?[^\s"'<>]*)?/gi;
  for (const match of html.matchAll(mediaRe)) {
    const raw = decode(match[0]).replace(/&amp;/g, "&");
    if (links.some(x => x.url === raw)) continue;
    const before = html.slice(Math.max(0, (match.index || 0) - 1200), match.index || 0);
    const season = raw.match(/[._\- ]S(\d{1,2})[._\- ]?E(\d{1,3})/i) || raw.match(/[._\- ](\d{1,2})x(\d{1,3})/i);
    const quality = before.match(/کیفیت\s*:<\/span>\s*<span[^>]*>([^<]+)/i)?.[1] || raw.match(/(2160p|1080p|720p|480p)/i)?.[1] || "";
    const version = /dubbed|farsi[._ -]?dub|دوبله/i.test(raw + before) ? "دوبله" : /sub|زیرنویس/i.test(raw + before) ? "زیرنویس" : "نامشخص";
    links.push({ url: raw, filename: decode(raw.split("/").pop()?.split("?")[0] || raw), season: season ? Number(season[1]) : undefined, episode: season ? Number(season[2]) : undefined, quality: strip(quality), version });
  }
  const seasons = [...html.matchAll(/<div\b[^>]*class=["'][^"']*download-season[^"']*["'][\s\S]*?(?=<div\b[^>]*class=["'][^"']*download-season|$)/gi)].map((m, i) => ({ title: strip(m[0].match(/aria-controls=["'][^"']+["'][^>]*>\s*([^<]+)/i)?.[1] || `فصل ${i + 1}`), links: links.filter(x => x.season === i + 1 || /season/i.test(x.filename)) }));
  return { title, poster, rating, imdb, url, kind: /\/series\//.test(url) ? "series" : "movie", seasons, links };
}
async function postDetails(url: string, env: Env) {
  const allowed = allowedHosts(env);
  const parsed = new URL(url);
  if (parsed.protocol !== "https:" || !allowed.has(parsed.hostname.toLowerCase())) throw new Error("آدرس صفحه خارج از دامنه‌های مجاز Film2Media است.");
  const html = await (await siteFetch(url, { headers: { Referer: settings(env).base + "/" } })).text();
  return parsePost(html, url);
}
async function stream(request: Request, env: Env) {
  const incoming = new URL(request.url);
  const target = incoming.searchParams.get("url");
  if (!target) return new Response("Missing url", { status: 400 });
  let parsed: URL;
  try { parsed = new URL(target); } catch { return new Response("Invalid url", { status: 400 }); }
  if (parsed.protocol !== "https:" || !allowedHosts(env).has(parsed.hostname.toLowerCase())) return new Response("Host not allowed", { status: 403 });
  const headers = new Headers({ "User-Agent": UA, "Referer": settings(env).base + "/" });
  const range = request.headers.get("Range"); if (range) headers.set("Range", range);
  try {
    const upstream = await fetch(parsed.href, { headers, redirect: "follow", signal: AbortSignal.timeout(30000) });
    const h = new Headers();
    for (const key of ["Content-Type", "Content-Length", "Content-Range", "Accept-Ranges", "Last-Modified", "ETag"]) {
      const value = upstream.headers.get(key); if (value) h.set(key, value);
    }
    h.set("Access-Control-Allow-Origin", "*");
    h.set("Cache-Control", "private, no-store");
    h.set("Content-Disposition", "inline");
    return new Response(upstream.body, { status: upstream.status, headers: h });
  } catch (e) { return new Response(e instanceof Error ? e.message : "Stream failed", { status: 502 }); }
}
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type,Range" } });
    try {
      if (url.pathname === "/api/health") return json({ ok: true, service: "Film2Media Worker", baseUrl: settings(env).base });
      if (url.pathname === "/api/search" && request.method === "GET") {
        const q = (url.searchParams.get("q") || "").trim();
        if (q.length < 2) return json({ error: "عبارت جست‌وجو باید حداقل ۲ حرف باشد." }, 400);
        if (q.length > 100) return json({ error: "عبارت جست‌وجو بیش از حد طولانی است." }, 400);
        return json({ results: await search(q, env) });
      }
      if (url.pathname === "/api/post" && request.method === "GET") {
        const target = url.searchParams.get("url") || "";
        if (!target) return json({ error: "آدرس فیلم ارسال نشده است." }, 400);
        return json(await postDetails(target, env));
      }
      if (url.pathname === "/api/stream" && request.method === "GET") return await stream(request, env);
      if (url.pathname.startsWith("/api/")) return json({ error: "API route not found" }, 404);
      return env.ASSETS.fetch(request);
    } catch (e) {
      return json({ error: e instanceof Error ? e.message : "خطای ناشناخته در ارتباط با منبع" }, 502);
    }
  }
} satisfies ExportedHandler<Env>;
