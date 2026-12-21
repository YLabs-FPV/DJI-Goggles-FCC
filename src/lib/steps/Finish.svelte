<script lang="ts">
  import StepShell from "../StepShell.svelte";
  import { wizard } from "../wizard.svelte";
  import { t } from "../../i18n/i18n.svelte";
</script>

<StepShell
  title={wizard.mode === "manual"
    ? t("finish.manualTitle")
    : wizard.unlocked
      ? t("finish.enabledTitle")
      : t("finish.disabledTitle")}
  description={wizard.unlocked ? t("finish.description") : t("finish.disabledDescription")}
>
  <div class="grid size-12 place-items-center rounded-full bg-success/10 text-success ring-1 ring-success/30">
    <svg viewBox="0 0 20 20" class="size-6" fill="currentColor" aria-hidden="true">
      <path
        fill-rule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
        clip-rule="evenodd"
      />
    </svg>
  </div>

  {#if !wizard.unlocked}
    <div role="alert" class="mt-6 rounded-lg border border-warning/30 bg-warning/10 p-4 text-sm text-warning">
      <p class="font-medium">{t("finish.resetTitle")}</p>
      <p class="mt-1 text-warning/80">{t("finish.resetBody")}</p>
    </div>
  {/if}

  {#snippet actions()}
    <button class="btn btn-secondary" onclick={() => wizard.reset()}>{t("finish.startOver")}</button>
  {/snippet}
</StepShell>
