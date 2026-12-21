<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    label,
    trigger,
    items,
  }: { label: string; trigger: Snippet; items: Snippet<[close: () => void]> } = $props();

  let open = $state(false);
  let root: HTMLDivElement;
  let button: HTMLButtonElement;

  const close = () => (open = false);

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && open) {
      close();
      button.focus();
    }
  }
</script>

<svelte:window
  onclick={(event) => {
    if (open && !root.contains(event.target as Node)) close();
  }}
  onkeydown={onKeydown}
/>

<div class="relative" bind:this={root}>
  <button
    bind:this={button}
    class="header-btn"
    aria-label={label}
    aria-haspopup="menu"
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    {@render trigger()}
  </button>

  {#if open}
    <div role="menu" class="absolute right-0 z-20 mt-2 min-w-44 rounded-lg border border-line bg-panel p-1 shadow-lg">
      {@render items(close)}
    </div>
  {/if}
</div>
