<script lang="ts">
  import type { Snippet } from "svelte";
  import { wizard } from "./wizard.svelte";
  import { t } from "../i18n/i18n.svelte";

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

<section class="rounded-xl border border-line bg-panel shadow-sm">
  <div class="px-6 pt-6 sm:px-8 sm:pt-8">
    <h2 bind:this={heading} tabindex="-1" class="text-xl font-bold tracking-tight text-fg outline-none">
      {title}
    </h2>
    {#if description}
      <p class="mt-2 max-w-xl text-sm leading-relaxed text-muted">{description}</p>
    {/if}
  </div>

  <div class="px-6 py-6 sm:px-8">
    {@render children?.()}

    {#if wizard.error}
      <div role="alert" class="mt-5 rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
        <p>{t(`errors.${wizard.error.key}`)}</p>
        <p class="mt-1.5 break-words font-mono text-xs text-danger/70">{wizard.error.detail}</p>
      </div>
    {/if}
  </div>

  <div class="flex items-center justify-between gap-3 border-t border-line px-6 py-4 sm:px-8">
    {#if wizard.index > 0 && wizard.step !== "finish"}
      <button class="btn btn-secondary" onclick={() => wizard.back()} disabled={wizard.busy}>{t("nav.back")}</button>
    {:else}
      <span></span>
    {/if}
    <div class="flex gap-2">{@render actions?.()}</div>
  </div>
</section>
