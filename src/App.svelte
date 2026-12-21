<script lang="ts">
  import Stepper from "./lib/Stepper.svelte";
  import Prepare from "./lib/steps/Prepare.svelte";
  import Connect from "./lib/steps/Connect.svelte";
  import Apply from "./lib/steps/Apply.svelte";
  import Finish from "./lib/steps/Finish.svelte";
  import { wizard } from "./lib/wizard.svelte";
  import { messages as m } from "./lib/messages";

  const views = { prepare: Prepare, connect: Connect, apply: Apply, finish: Finish };
  const Current = $derived(views[wizard.step]);
</script>

<div class="mx-auto flex min-h-screen max-w-3xl flex-col px-5 sm:px-8">
  <header class="flex items-center justify-between border-b border-line py-6">
    <div class="flex items-center gap-3">
      <span class="grid size-8 place-items-center rounded-md bg-accent/10 text-accent ring-1 ring-accent/30">
        <svg viewBox="0 0 24 24" class="size-4" fill="currentColor" aria-hidden="true">
          <path d="M13.5 2 5 13.5h5.5L9.5 22 19 9.5h-5.8z" />
        </svg>
      </span>
      <span class="text-sm font-semibold tracking-tight text-white">{m.app.name}</span>
    </div>
    <a
      href={m.app.githubUrl}
      class="text-sm text-zinc-400 transition-colors hover:text-white"
      target="_blank"
      rel="noreferrer">{m.app.github}</a
    >
  </header>

  <main class="flex-1 py-12">
    <h1 class="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">{m.hero.title}</h1>
    <p class="mt-4 max-w-xl text-pretty leading-relaxed text-zinc-400">{m.hero.body}</p>

    <div class="mt-10">
      <Stepper />
      <div class="mt-6">
        <Current />
      </div>
    </div>
  </main>

  <footer class="border-t border-line py-6 text-xs leading-relaxed text-zinc-500">{m.app.disclaimer}</footer>
</div>
