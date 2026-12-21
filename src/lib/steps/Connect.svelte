<script lang="ts">
  import StepShell from "../StepShell.svelte";
  import { wizard } from "../wizard.svelte";
  import { messages } from "../messages";

  const m = messages.connect;
</script>

<StepShell title={m.title} description={m.description}>
  {#if wizard.card}
    <div class="flex items-center justify-between gap-4 rounded-lg border border-line bg-canvas p-4">
      <div class="flex min-w-0 items-center gap-3">
        <span class="size-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgb(52_211_153/0.15)]"></span>
        <div class="min-w-0">
          <p class="text-sm font-medium text-white">{m.selected}</p>
          <p class="mt-0.5 truncate font-mono text-xs text-zinc-400">{wizard.card.name || m.unnamed}</p>
        </div>
      </div>
      <button class="btn btn-secondary shrink-0" onclick={() => wizard.selectCard()} disabled={wizard.busy}>
        {m.change}
      </button>
    </div>

    {#if wizard.missing.length > 0}
      <div role="status" class="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
        <p class="font-medium">{m.warningTitle}</p>
        <p class="mt-1 text-amber-200/80">{m.warningBody}</p>
        <ul class="mt-3 flex flex-wrap gap-2">
          {#each wizard.missing as id}
            <li class="rounded-md bg-amber-500/10 px-2 py-1 font-mono text-xs text-amber-200">{m.missing[id]}</li>
          {/each}
        </ul>
      </div>
    {/if}
  {:else}
    <button class="btn btn-secondary" onclick={() => wizard.selectCard()} disabled={wizard.busy}>
      {m.select}
    </button>
  {/if}

  {#snippet actions()}
    <button class="btn btn-primary" onclick={() => wizard.next()} disabled={!wizard.canContinue || wizard.busy}>
      {messages.nav.continue}
    </button>
  {/snippet}
</StepShell>
