# Film2Media Worker

A Persian, responsive web interface and Cloudflare Worker API for the public Film2Media catalogue. This project ports the network-facing parts of [lombalo/film2media-cli](https://github.com/lombalo/film2media-cli) to Cloudflare Workers. It cannot run desktop programs such as aria2c, mpv, VLC or PotPlayer inside Workers.

## Features
- Persian RTL responsive catalogue UI.
- Search through the original `POST /quick-search` endpoint, with HTML search fallback.
- Movie and series detail extraction: title, poster, IMDb ID/rating, direct media links.
- Mirror fallback and configurable source domains.
- Same-origin streaming proxy with HTTP Range forwarding.
- Host allow-list on detail and stream routes to prevent arbitrary URL fetching / SSRF.

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | Worker and source status |
| GET | `/api/search?q=...` | Search Film2Media |
| GET | `/api/post?url=...` | Extract detail and media links |
| GET | `/api/stream?url=...` | Proxy media from an allowed source host; forwards Range |

## Deploy

Requirements: Node.js 20+ and a Cloudflare account.

```bash
npm install
npx wrangler login
npm run dev
npm run typecheck
npm run deploy
```

The Worker serves `public/` using Workers Static Assets. No VPS is required.

## Configuration

Edit `vars` in `wrangler.jsonc`:
- `F2M_BASE_URL`: primary source domain.
- `F2M_MIRRORS`: comma-separated mirror domains.
- `SEARCH_SORT`: sort value sent to `/quick-search`.

## Limitations
- Film2Media can change domains, markup, anti-bot rules or its search response; parsers may need updates.
- Workers cannot execute desktop binaries. The app returns direct links and proxies compatible media responses.
- Browser playback depends on codec/container support. MP4/WebM/HLS are more likely to work than MKV/AVI.
- Use only content you are authorized to access.

## License
MIT. See [LICENSE](LICENSE).
