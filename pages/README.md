# Public install page

This folder is published to GitHub Pages by
`.github/workflows/pages.yml`:

https://paatrickjaane.github.io/nuvio-directstream/

It is a single static page that anyone can open to copy the public manifest
URL or tap **Open in Nuvio**:

```text
https://nuvio-directstream.vercel.app/public/manifest.json
```

GitHub Pages only serves static files, so it cannot run the addon backend
(database, catalog/meta/stream routes, proxy, ZIP streaming). The manifest
must stay on the app server, because Nuvio looks for those routes at the
same address as the manifest.
