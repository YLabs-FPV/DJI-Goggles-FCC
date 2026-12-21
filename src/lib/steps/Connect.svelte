<script lang="ts">
  import StepShell from "../StepShell.svelte";
  import { wizard } from "../wizard.svelte";
  import { t } from "../../i18n/i18n.svelte";
</script>

<StepShell title={t("connect.title")} description={t("connect.description")}>
  {#if wizard.card}
    <div class="flex items-center justify-between gap-4 rounded-lg border border-line bg-canvas p-4">
      <div class="flex min-w-0 items-center gap-3">
        <span
          class="size-2.5 shrink-0 rounded-full bg-success shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-success)_15%,transparent)]"
        ></span>
        <div class="min-w-0">
          <p class="text-sm font-medium text-fg">{t("connect.selected")}</p>
        </div>
      </div>
      <button class="btn btn-secondary shrink-0" onclick={() => wizard.selectCard()} disabled={wizard.busy}>
        {t("connect.change")}
      </button>
    </div>

    {#if wizard.missing.length > 0}
      <div role="status" class="mt-4 rounded-lg border border-warning/30 bg-warning/10 p-4 text-sm text-warning">
        <p class="font-medium">{t("connect.warningTitle")}</p>
        <p class="mt-1 text-warning/80">{t("connect.warningBody")}</p>
        <ul class="mt-3 flex flex-wrap gap-2">
          {#each wizard.missing as id}
            <li class="rounded-md bg-warning/10 px-2 py-1 font-mono text-xs">{t(`connect.missing.${id}`)}</li>
          {/each}
        </ul>
      </div>
    {/if}
  {:else}
    <button class="btn btn-secondary" onclick={() => wizard.selectCard()} disabled={wizard.busy}>
      {t("connect.select")}
    </button>
  {/if}

  <div class="mt-4">
    <button
      class="cursor-pointer text-xs text-muted underline underline-offset-2 transition-colors hover:text-fg disabled:cursor-not-allowed disabled:opacity-50"
      onclick={() => wizard.startManual()}
      disabled={wizard.busy}
    >
      {t("connect.manualLink")}
    </button>
  </div>

  {#snippet actions()}
    <button class="btn btn-primary" onclick={() => wizard.next()} disabled={!wizard.canContinue || wizard.busy}>
      {t("nav.continue")}
    </button>
  {/snippet}
</StepShell>
