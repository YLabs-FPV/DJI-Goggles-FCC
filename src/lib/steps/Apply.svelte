<script lang="ts">
  import StepShell from "../StepShell.svelte";
  import { wizard } from "../wizard.svelte";
  import { messages } from "../messages";

  const m = messages.apply;
</script>

<StepShell title={m.title} description={m.description}>
  <div class="flex items-center gap-3 rounded-lg border border-line bg-canvas p-4" aria-live="polite">
    <span
      class="size-2.5 shrink-0 rounded-full {wizard.unlocked
        ? 'bg-emerald-400 shadow-[0_0_0_4px_rgb(52_211_153/0.15)]'
        : 'bg-zinc-500'}"
    ></span>
    <p class="text-sm font-medium text-white">{wizard.unlocked ? m.enabledState : m.disabledState}</p>
  </div>

  {#if wizard.unlocked}
    <p class="mt-3 text-sm leading-relaxed text-zinc-400">{m.disableNote}</p>
  {/if}

  {#snippet actions()}
    {#if wizard.unlocked}
      <button class="btn btn-danger" onclick={() => wizard.apply()} disabled={wizard.busy}>
        {wizard.busy ? m.working : m.disable}
      </button>
      <button class="btn btn-secondary" onclick={() => wizard.keep()} disabled={wizard.busy}>{m.keep}</button>
    {:else}
      <button class="btn btn-primary" onclick={() => wizard.apply()} disabled={wizard.busy}>
        {wizard.busy ? m.working : m.enable}
      </button>
    {/if}
  {/snippet}
</StepShell>
