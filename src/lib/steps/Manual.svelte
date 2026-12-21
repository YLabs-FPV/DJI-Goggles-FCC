<script lang="ts">
  import Download from "@lucide/svelte/icons/download";
  import StepShell from "../StepShell.svelte";
  import { wizard } from "../wizard.svelte";
  import { downloadMarker } from "../sdcard";
  import { list, t } from "../../i18n/i18n.svelte";
</script>

<StepShell title={t("manual.title")} description={t("manual.description")}>
  <ol class="divide-y divide-line border-y border-line">
    {#each list("manual.instructions") as text, i}
      <li class="flex gap-4 py-3.5">
        <span class="w-5 shrink-0 font-mono text-sm text-muted">{i + 1}</span>
        <div>
          <span class="text-sm leading-relaxed text-fg">{text}</span>
          {#if i === 0}
            <div class="mt-3">
              <button class="btn btn-secondary" onclick={downloadMarker}>
                <Download class="size-4" aria-hidden="true" />
                {t("manual.download")}
              </button>
            </div>
          {/if}
        </div>
      </li>
    {/each}
  </ol>

  <p class="mt-5 text-sm leading-relaxed text-muted">{t("manual.note")}</p>
  <p class="mt-2 text-sm leading-relaxed text-muted">{t("manual.disableHint")}</p>

  {#snippet actions()}
    <button class="btn btn-primary" onclick={() => wizard.finishManual()}>{t("manual.done")}</button>
  {/snippet}
</StepShell>
