# DJI FCC Unlock

Enable FCC mode on compatible DJI FPV goggles and air units by writing a marker file to a microSD card, entirely in your browser.

[Go to the website](https://fcc.yarosfpv.com)

## Development

Built with Vite, TypeScript, Svelte 5 and Tailwind CSS 4.

```sh
pnpm install
pnpm dev      # start the dev server
pnpm check    # type-check
pnpm build    # production build into dist/
```

The tool uses the File System Access API, so it requires a Chromium-based desktop browser.

Deployment to GitHub Pages is handled by `.github/workflows/deploy.yml` (set Pages source to "GitHub Actions").
