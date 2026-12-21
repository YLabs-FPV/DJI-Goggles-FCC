<script lang="ts">
  import StepShell from "../StepShell.svelte";
  import { wizard } from "../wizard.svelte";
  import { messages } from "../messages";

  const m = messages.finish;
</script>

<StepShell
  title={wizard.unlocked ? m.enabledTitle : m.disabledTitle}
  description={wizard.unlocked ? m.description : m.disabledDescription}
>
  <div
    class="grid size-12 place-items-center rounded-full bg-emerald-400/10 text-emerald-400 ring-1 ring-emerald-400/30"
  >
    <svg viewBox="0 0 20 20" class="size-6" fill="currentColor" aria-hidden="true">
      <path
        fill-rule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
        clip-rule="evenodd"
      />
    </svg>
  </div>

  {#if !wizard.unlocked}
    <div role="alert" class="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
      <p class="font-medium">{m.resetTitle}</p>
      <p class="mt-1 text-amber-200/80">{m.resetBody}</p>
    </div>
  {/if}

  {#snippet actions()}
    <button class="btn btn-secondary" onclick={() => wizard.reset()}>{m.startOver}</button>
  {/snippet}
</StepShell>
