<script lang="ts">
  import type { Snippet } from "svelte";
  import { wizard } from "./wizard.svelte";
  import { messages as m } from "./messages";

  let {
    title,
    description,
    children,
    actions,
  }: { title: string; description?: string; children?: Snippet; actions?: Snippet } = $props();

  let heading: HTMLHeadingElement;

  // Move focus to the new step so keyboard and screen reader users land on it.
  $effect(() => {
    heading.focus({ preventScroll: true });
  });
</script>

<section class="rounded-xl border border-line bg-panel">
  <div class="px-6 pt-6 sm:px-8 sm:pt-8">
    <h2 bind:this={heading} tabindex="-1" class="text-xl font-semibold tracking-tight text-white outline-none">
      {title}
    </h2>
    {#if description}
      <p class="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">{description}</p>
    {/if}
  </div>

  <div class="px-6 py-6 sm:px-8">
    {@render children?.()}

    {#if wizard.error}
      <p role="alert" class="mt-5 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">{wizard.error}</p>
    {/if}
  </div>

  <div class="flex items-center justify-between gap-3 border-t border-line px-6 py-4 sm:px-8">
    {#if wizard.index > 0 && wizard.step !== "finish"}
      <button class="btn btn-secondary" onclick={() => wizard.back()} disabled={wizard.busy}>{m.nav.back}</button>
    {:else}
      <span></span>
    {/if}
    <div class="flex gap-2">{@render actions?.()}</div>
  </div>
</section>
