<script lang="ts">
  import Stepper from "./lib/Stepper.svelte";
  import LanguageSelector from "./lib/LanguageSelector.svelte";
  import ThemeToggle from "./lib/ThemeToggle.svelte";
  import Prepare from "./lib/steps/Prepare.svelte";
  import Connect from "./lib/steps/Connect.svelte";
  import Manual from "./lib/steps/Manual.svelte";
  import Apply from "./lib/steps/Apply.svelte";
  import Finish from "./lib/steps/Finish.svelte";
  import { wizard } from "./lib/wizard.svelte";
  import { AUTHOR_NAME, AUTHOR_URL, GITHUB_URL } from "./consts";
  import { i18n, t } from "./i18n/i18n.svelte";

  const views = { prepare: Prepare, connect: Connect, manual: Manual, apply: Apply, finish: Finish };
  const Current = $derived(views[wizard.step]);

  $effect(() => {
    document.documentElement.lang = i18n.lang;
    document.title = t("meta.title");
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta.description"));
  });
</script>

<div class="flex min-h-screen flex-col">
  <header class="sticky top-0 z-10 border-b border-line bg-header shadow-sm">
    <div class="mx-auto flex max-w-3xl items-center justify-between px-5 py-3 sm:px-8">
      <div class="flex items-center gap-3">
        <span class="grid size-8 place-items-center rounded-md bg-primary/10 text-primary ring-1 ring-primary/30">
          <svg viewBox="0 0 24 24" class="size-4" fill="currentColor" aria-hidden="true">
            <path d="M13.5 2 5 13.5h5.5L9.5 22 19 9.5h-5.8z" />
          </svg>
        </span>
        <div class="flex flex-col">
          <span class="text-lg font-bold leading-tight tracking-tight text-fg">{t("app.name")}</span>
          <span class="text-xs leading-tight text-muted">
            {t("app.by")}
            <a href={AUTHOR_URL} class="font-medium text-primary hover:underline" target="_blank" rel="noreferrer"
              >{AUTHOR_NAME}</a
            >
          </span>
        </div>
      </div>
      <div class="flex items-center gap-2 sm:gap-3">
        <a href={GITHUB_URL} class="header-btn" target="_blank" rel="noreferrer" aria-label={t("app.github")}>
          <svg viewBox="0 0 16 16" class="size-4.5" fill="currentColor" aria-hidden="true">
            <path
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
            />
          </svg>
        </a>
        <LanguageSelector />
        <ThemeToggle />
      </div>
    </div>
  </header>

  <main class="mx-auto w-full max-w-3xl flex-1 px-5 py-12 sm:px-8">
    <h1 class="text-balance text-3xl font-bold tracking-tight text-fg sm:text-4xl">{t("hero.title")}</h1>
    <p class="mt-4 max-w-xl text-pretty leading-relaxed text-muted">{t("hero.body")}</p>

    <div class="mt-10">
      <Stepper />
      <div class="mt-6">
        <Current />
      </div>
    </div>
  </main>

  <footer class="border-t border-line">
    <p class="mx-auto max-w-3xl px-5 py-6 text-xs leading-relaxed text-muted sm:px-8">{t("app.disclaimer")}</p>
  </footer>
</div>
