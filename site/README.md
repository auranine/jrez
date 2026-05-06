# Johnny Rivera - Resume Site

Agent built resume builder application and site. Built with Astro, deployed to Cloudflare Pages.

## Commands

Run from the `site/` directory:

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start dev server at `localhost:4321`        |
| `npm run build`   | Build to `./dist/`                          |
| `npm run preview` | Preview the build locally before deploying  |

## Saving / Exporting PDF

Mac only. No Windows support.

1. Run `npm run dev` and open `localhost:4321` in Safari or Chrome
2. File > Print (or Cmd+P)
3. In the print dialog, click "Open PDF in Preview"
4. Save from Preview

For best results use Chrome — it renders the print styles closest to the screen layout.
