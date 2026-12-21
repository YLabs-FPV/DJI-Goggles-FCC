<script lang="ts">
  import StepShell from "../StepShell.svelte";
  import { wizard } from "../wizard.svelte";
  import { isSupported } from "../sdcard";
  import { messages } from "../messages";

  const m = messages.prepare;
</script>

<StepShell title={m.title} description={m.description}>
  {#if !isSupported}
    <div role="alert" class="mb-6 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
      <p class="font-medium">{m.unsupportedTitle}</p>
      <p class="mt-1 text-amber-200/80">{m.unsupportedBody}</p>
    </div>
  {/if}

  <ol class="divide-y divide-line border-y border-line">
    {#each m.instructions as text, i}
      <li class="flex gap-4 py-3.5">
        <span class="w-5 shrink-0 font-mono text-sm text-zinc-500">{i + 1}</span>
        <span class="text-sm leading-relaxed text-zinc-300">{text}</span>
      </li>
    {/each}
  </ol>

  <h3 class="mt-7 text-xs font-medium uppercase tracking-wider text-zinc-500">{m.compatibleHeading}</h3>
  <ul class="mt-3 flex flex-wrap gap-2">
    {#each m.devices as device}
      <li class="rounded-md border border-line bg-canvas px-3 py-1.5 text-sm text-zinc-300">{device}</li>
    {/each}
  </ul>

  {#snippet actions()}
    <button class="btn btn-primary" onclick={() => wizard.next()} disabled={!wizard.canContinue}>
      {messages.nav.continue}
    </button>
  {/snippet}
</StepShell>
