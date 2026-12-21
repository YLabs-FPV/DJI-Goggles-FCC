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

## Translations

All text lives in `src/i18n/locales/*.json`, with `en.json` as the source of truth. To add a language, copy `en.json`, translate it, then register it in `src/i18n/i18n.svelte.ts` (the import, the `languages` list and the `ui` map). Every locale is type-checked against `en.json`, so a missing key fails `pnpm check`. The language is detected from the browser and remembered once chosen.

The tool uses the File System Access API, so it requires a Chromium-based desktop browser.

The site is deployed to Cloudflare Workers on every push to `main`. GitHub Actions (`.github/workflows/ci.yml`) only type-checks and builds.
