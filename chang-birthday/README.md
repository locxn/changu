# Chang Birthday

A polished, romantic, mobile-first birthday website for Chang, made with React, Vite, Tailwind CSS, and Framer Motion.

## Getting started

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Build the static site:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deploy to GitHub Pages

This project is configured for a repository named `chang-birthday` with this Vite base path:

```js
base: "/chang-birthday/"
```

Deploy with:

```bash
npm run deploy
```

The deploy script builds the site and publishes the `dist` folder with `gh-pages`.

Note: because this project currently lives inside a folder named `6:14`, the npm scripts call the local package binaries through `node ./node_modules/...` so macOS does not split the path at the colon.

```json
"deploy": "npm run build && node ./node_modules/gh-pages/bin/gh-pages.js -d dist"
```

## Replace playlist links

Playlist data lives in:

```txt
src/data/playlist.js
```

Each track has a placeholder URL:

```js
url: "https://open.spotify.com/"
```

Replace that value with the real Spotify or YouTube link for each song.

## Change the GitHub Pages base path

If the repository name changes, update `vite.config.js`:

```js
export default defineConfig({
  base: "/new-repo-name/",
  plugins: [react()],
})
```

For a custom domain or root deployment, use:

```js
base: "/"
```

## Notes

- Static site only
- No backend
- No API calls
- No autoplay music
- No external image dependencies required
