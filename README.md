<div align="center">

# Nuvio DirectStream

### Your direct links, playing in Nuvio.

Original quality. Honest link status. No rehosting, no conversion.

[![Install page](https://img.shields.io/badge/Install_page-brown_%26_gold-c9a45c?style=for-the-badge&labelColor=141210)](https://paatrickjaane.github.io/nuvio-directstream/)
[![Public manifest](https://img.shields.io/badge/Public_manifest-copy_%26_paste-c9a45c?style=for-the-badge&labelColor=141210)](https://nuvio-directstream.vercel.app/public/manifest.json)
[![License MIT](https://img.shields.io/badge/License-MIT-c9a45c?style=for-the-badge&labelColor=141210)](LICENSE)

![Nuvio DirectStream](https://capsule-render.vercel.app/api?type=waving&height=220&color=0:141210,50:2b251c,100:c9a45c&text=DirectStream&fontColor=f5efe4&fontSize=64&fontAlignY=38&desc=Your%20direct%20links%2C%20playing%20in%20Nuvio.&descColor=dcbc7d&descSize=20&descAlignY=62)

</div>

---

## Add it to Nuvio

Anyone can use the shared public catalog. No account and no token are needed.

| Step | What to do |
| --- | --- |
| 1 | Open the [install page](https://paatrickjaane.github.io/nuvio-directstream/) and copy the manifest URL, or tap **Open in Nuvio**. |
| 2 | In Nuvio, go to **Settings, then Addons, then Add addon**. |
| 3 | Paste the manifest URL below and save. |
| 4 | DirectStream catalogs appear in Nuvio. Pick a title and press play. |

```text
https://nuvio-directstream.vercel.app/public/manifest.json
```

## At a glance

| | |
| --- | --- |
| **Public catalog** | Shared, read-only, free for everyone. |
| **Private library** | Your own links, your own token, your own manifest. |
| **Quality** | The original file, streamed as-is. Nothing transcoded. |
| **Packs** | ZIP and ZIP64 episode packs stream episode by episode. |
| **Honesty** | Dead or unsupported links say so. Nothing is faked. |

---

### What "public" means

- The public catalog is **read-only**. Everyone sees the same shared sources,
  curated by the owner of this deployment.
- Public users **cannot** add, edit, delete, or test sources, and cannot see
  any saved request headers or secrets.
- There is no token-less `/manifest.json`. The word `public` in the URL is
  the shared read-only library name — it is not a secret.

> **Why is the manifest not on GitHub Pages?**
> GitHub Pages only serves static files, so it hosts the install page above.
> The addon itself needs a real server (database, catalog, stream, and proxy
> routes), and Nuvio looks for those routes at the same address as the
> manifest. That is why the working manifest stays on the app server.

---

## Want your own private library?

Use this if you want to add **your own** links instead of only viewing the
shared catalog.

1. Open https://nuvio-directstream.vercel.app/configure
2. Create a private library. You will get a private token — save it safely.
   It is shown once, and only its hash is stored in the database.
3. Paste a direct media link and press **Play**, or manage links from the
   dashboard.
4. In the dashboard, open **Install in Nuvio** and add your private manifest
   URL to Nuvio. It looks like this:

   ```text
   https://nuvio-directstream.vercel.app/<your-token>/manifest.json
   ```

5. In Nuvio, you can also use **Add Direct Link** on a movie or episode page
   to attach your own link to that exact title or episode.

Never share your private token or private manifest URL. If it leaks, rotate
the token in **Dashboard → Settings**; the old URL stops working at once.

---

## What it does

- **Movies, series, and episodes** in Nuvio, with three catalogs:
  **Direct Links**, **DirectStream Playlist**, and **DirectStream ZIP**.
- **Original quality.** The original file is streamed as-is, with proper
  range requests, so seeking works when the source and player support it.
- **Honest status for every link** — ready, possibly compatible, auth
  required, expired, unsupported, and so on — based on what the server
  actually observed.
- **Nice titles and artwork.** Release names are cleaned up, and TMDB can
  add poster, logo, background, year, cast, and crew when it finds a match.
- **Release tags and badges** such as 4K, 1080p, HEVC, HDR, Dolby Vision,
  DTS, and Atmos, read from the source name. These are hints from the name,
  not verified inspection of the file. If something is unknown, it says
  **Not reported** instead of guessing.
- **Optional compatibility proxy** for links that need saved request
  headers. Direct playback is the default; the proxy is per link and clearly
  labelled.
- **ZIP episode packs.** A supported `.zip` pack appears as a series, and
  each episode streams on its own. The full pack is never downloaded.

## Supported sources

Direct links to complete media files you are authorized to use, for example:

`.mkv` `.mp4` `.m4v` `.webm` `.mov` `.avi` `.wmv` `.flv` `.ts` `.m2ts`
`.mpg` `.mpeg` — and supported `.zip` episode packs (standard ZIP and
single-disk ZIP64, stored or DEFLATE entries).

## Not supported

- Web pages, HTML players, login or download pages
- DRM-protected or unauthorized sources — DirectStream does not bypass DRM,
  authentication, or any access control
- `.rar`, `.7z`, `.torrent`, `.nzb`, `.iso`, BDMV, nested or encrypted packs
- Separate video + audio files that need merging
- Transcoding or remuxing — there is no converted-quality option
- Expired or presigned URLs after they expire; add a fresh URL instead

Playback still depends on Nuvio, your device, codecs, audio/subtitle tracks,
the source server, and your network. A "ready" status means the link
answered correctly; it cannot promise every device can decode the file.

---

## How it works

```text
You paste a direct link
        │
        ▼
DirectStream checks the link safely (SSRF guard, tiny ranged reads)
        │
        ▼
Link + metadata are saved in Postgres (headers encrypted, token hashed)
        │
        ▼
Nuvio reads the manifest, catalog, and stream routes
        │
        ▼
Nuvio streams the original file from its source
```

Your media files stay where they are. DirectStream stores links and
metadata, not media bytes.

## Security, in short

- Library tokens are stored only as SHA-256 hashes.
- Saved request headers are encrypted with AES-256-GCM and are never shown
  back in the UI or sent to the player unless you explicitly choose that.
- Every outbound request is SSRF-checked: DNS is validated and pinned,
  private/internal addresses are blocked, and redirects are re-checked.
- Unknown tokens and unknown routes return the same plain `404`, so probing
  reveals nothing.
- Only add media you own or are authorized to access. This project does not
  grant rights to any content.

See [SECURITY.md](SECURITY.md) for more detail.

---

## Run it yourself (developers)

You need **Node.js 20.19+** (22 LTS recommended) and **Postgres**.

```bash
git clone https://github.com/paatrickjaane/nuvio-directstream.git
cd nuvio-directstream
npm ci
npm run gen:key
cp .env.example .env   # Windows: copy .env.example .env
npm run db:migrate
npm run dev
```

Then open the local address printed in the terminal, create a library at
`/configure`, and install its manifest URL in Nuvio.

### Environment variables

| Variable | Required | What it is |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Postgres connection string |
| `HEADERS_ENCRYPTION_KEY` | Yes | Key from `npm run gen:key`; keep it stable and secret |
| `APP_URL` | Recommended | Public address of your deployment, no trailing slash |
| `TMDB_API_TOKEN` or `TMDB_API_KEY` | Optional | TMDB artwork and metadata (use one) |
| `PUBLIC_SHARED_ADMIN_TOKEN` | Optional | Private owner token to curate the shared public catalog |
| `DATABASE_SSL` | Optional | `auto` (default), `require`, `disable`, or `no-verify` |
| `PROXY_TIMEOUT_MS` | Optional | Compatibility-proxy timeout, default `280000` |

Never commit a real `.env`, token, key, or presigned URL.

### Checks

```bash
npm run lint
npm test
npm run build
```

### Deploy

This is a standard Next.js app and needs a Node.js server plus Postgres —
for example Vercel, or your own server behind a TLS reverse proxy.
GitHub Pages cannot run the backend; in this repo it only publishes the
static install page, [`docs/index.html`](docs/index.html).

Full steps, platform limits, backup, and token rotation are in
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Project layout

```text
src/app/          Pages and API/addon routes (Next.js App Router)
src/components/   Dashboard and configure UI
src/lib/          Addon logic, inspection, SSRF guard, ZIP streaming, TMDB
migrations/       Postgres migrations
tests/            Vitest test suite
docs/index.html   Static GitHub Pages install page
docs/             Protocol notes, deployment, troubleshooting
```

## More docs

- [Protocol notes](docs/PROTOCOL-NOTES.md) — manifest, catalog, meta, stream routes
- [Deployment](docs/DEPLOYMENT.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Manual acceptance checks](docs/MANUAL-ACCEPTANCE.md)
- [Security](SECURITY.md)

## Contributing

Fork the repo, make your change on a branch, and run lint, tests, and build
before opening a pull request. Keep docs accurate, and never commit secrets,
raw tokens, or presigned URLs.

## License

[MIT](LICENSE) © 2026. Not affiliated with Nuvio or Stremio.
