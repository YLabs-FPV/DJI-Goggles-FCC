<script lang="ts">
  import StepShell from "../StepShell.svelte";
  import { wizard } from "../wizard.svelte";
  import { t } from "../../i18n/i18n.svelte";
</script>

<StepShell title={t("apply.title")} description={t("apply.description")}>
  <div class="flex items-center gap-3 rounded-lg border border-line bg-canvas p-4" aria-live="polite">
    <span
      class="size-2.5 shrink-0 rounded-full {wizard.unlocked
        ? 'bg-success shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-success)_15%,transparent)]'
        : 'bg-muted'}"
    ></span>
    <p class="text-sm font-medium text-fg">
      {wizard.unlocked ? t("apply.enabledState") : t("apply.disabledState")}
    </p>
  </div>

  {#if wizard.unlocked}
    <p class="mt-3 text-sm leading-relaxed text-muted">{t("apply.disableNote")}</p>
  {/if}

  {#snippet actions()}
    {#if wizard.unlocked}
      <button class="btn btn-danger" onclick={() => wizard.apply()} disabled={wizard.busy}>
        {wizard.busy ? t("apply.working") : t("apply.disable")}
      </button>
      <button class="btn btn-secondary" onclick={() => wizard.keep()} disabled={wizard.busy}>
        {t("apply.keep")}
      </button>
    {:else}
      <button class="btn btn-primary" onclick={() => wizard.apply()} disabled={wizard.busy}>
        {wizard.busy ? t("apply.working") : t("apply.enable")}
      </button>
    {/if}
  {/snippet}
</StepShell>
