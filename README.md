# Social media platform specs

Caption limits, media sizes, video lengths, aspect ratios and file formats for X (Twitter), Instagram, TikTok, LinkedIn, YouTube, Facebook, Threads, Pinterest, Bluesky, Mastodon, Telegram, Discord, Google Business Profile and WordPress, as one JSON file.

These are the limits [Auto Poster AI](https://autoposter.ai) checks before it publishes, so they track what each platform's API accepts, which is often stricter than the in-app limits in help-center articles.

```bash
npm i @autoposter/platform-specs
```

```js
import specs from "@autoposter/platform-specs";

specs.platforms.instagram.captionMaxLength;   // 2200
specs.platforms.tiktok.video.maxDuration;     // 600 (seconds)
specs.platforms.twitter.image.maxSize;        // 5242880 (bytes)
```

No install needed: fetch the raw JSON from
`https://cdn.jsdelivr.net/npm/@autoposter/platform-specs/specs.json`.

## At a glance

<!-- table:start -->
| Platform | Caption chars | Max files | Image max | Video max | Video length | Video ratios |
|---|---|---|---|---|---|---|
| twitter | 280 | 4 | 5 MB | 512 MB | 2 min 20 s | 16:9, 9:16, 1:1, 4:5, 2:3, 1.91:1 |
| facebook | 63206 | 10 | 4 MB | 4 GB | 4 h | – |
| instagram | 2200 | 10 | 8 MB | 1 GB | 15 min | 9:16, 1:1, 4:5, 16:9, 1.91:1 |
| linkedin | 3000 | 9 | 5 MB | 5 GB | 15 min | 16:9, 1:1, 4:5, 9:16 |
| tiktok | 2200 | 35 | 20 MB | 4 GB | 10 min | 9:16, 1:1, 16:9 |
| youtube | 5000 | – | – | 128 GB | 12 h | – |
| pinterest | 500 | 5 | 20 MB | 2 GB | 15 min | 1:1, 2:3, 4:5, 9:16 |
| threads | 500 | 10 | 8 MB | 1 GB | 5 min | – |
| telegram | 4096 | 10 | 10 MB | 50 MB | 10 min | – |
| bluesky | 300 | 4 | 2 MB | 300 MB | 10 min | – |
| mastodon | 500 | 4 | 16 MB | 40 MB | – | – |
| wordpress | 60000 | 1 | 20 MB | 50 MB | – | – |
| discord | 2000 | 10 | 25 MB | 25 MB | – | – |
| google_business | 1500 | 1 | 5 MB | – | – | – |

_Last synced 2026-12-15._
<!-- table:end -->

## Shape

Each platform has `captionMaxLength`, optional `titleMaxLength`, `maxFiles`, `requiresMedia` (`"any"` or `"video"` when text-only posts are rejected), and per media kind (`image`, `gif`, `video`, `reel`, `story`, `short`):

| Field | Unit |
|---|---|
| `maxSize`, `minSize` | bytes |
| `maxDuration`, `minDuration` | seconds |
| `minWidth`, `maxWidth`, `minHeight`, `maxHeight` | pixels |
| `minFps`, `maxFps` | frames per second |
| `formats` | file extensions |
| `aspectRatio` | `"width:height"` strings |

A missing field means no known limit. Types ship in `index.d.ts`.

## Found a wrong number?

Platforms change limits often. Open an issue or PR with a link to the platform's API docs.

## Want to skip all this?

Auto Poster AI resizes, re-encodes and fits media to each platform automatically, then publishes on schedule. Try the [CLI](https://github.com/autoposterai/cli) (`npx @autoposter/cli post "hi" --to x,linkedin --media clip.mp4`) or the [web app](https://autoposter.ai).

## License

MIT
