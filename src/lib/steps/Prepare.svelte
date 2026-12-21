<script lang="ts">
  import StepShell from "../StepShell.svelte";
  import { wizard } from "../wizard.svelte";
  import { isSupported } from "../sdcard";
  import { list, t } from "../../i18n/i18n.svelte";
</script>

<StepShell title={t("prepare.title")} description={t("prepare.description")}>
  {#if !isSupported}
    <div role="alert" class="mb-6 rounded-lg border border-warning/30 bg-warning/10 p-4 text-sm text-warning">
      <p class="font-medium">{t("prepare.unsupportedTitle")}</p>
      <p class="mt-1 text-warning/80">{t("prepare.unsupportedBody")}</p>
    </div>
  {/if}

  <ol class="divide-y divide-line border-y border-line">
    {#each list("prepare.instructions") as text, i}
      <li class="flex gap-4 py-3.5">
        <span class="w-5 shrink-0 font-mono text-sm text-muted">{i + 1}</span>
        <span class="text-sm leading-relaxed text-fg">{text}</span>
      </li>
    {/each}
  </ol>

  <h3 class="mt-7 text-xs font-medium uppercase tracking-wider text-muted">{t("prepare.compatibleHeading")}</h3>
  <ul class="mt-3 flex flex-wrap gap-2">
    {#each list("prepare.devices") as device}
      <li class="rounded-md border border-line bg-canvas px-3 py-1.5 text-sm text-fg">{device}</li>
    {/each}
  </ul>

  {#snippet actions()}
    {#if isSupported}
      <button class="btn btn-primary" onclick={() => wizard.next()}>{t("nav.continue")}</button>
    {:else}
      <button class="btn btn-primary" onclick={() => wizard.startManual()}>{t("prepare.manualContinue")}</button>
    {/if}
  {/snippet}
</StepShell>
