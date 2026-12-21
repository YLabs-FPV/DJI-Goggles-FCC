<script lang="ts">
  import { wizard } from "./wizard.svelte";
  import { t } from "../i18n/i18n.svelte";
</script>

<nav aria-label={t("nav.progress")}>
  <p class="mb-3 text-xs font-medium uppercase tracking-wider text-muted sm:hidden">
    {t("nav.stepOf", { current: wizard.index + 1, total: wizard.steps.length })} · {t(`steps.${wizard.step}.label`)}
  </p>
  <ol class="flex items-center gap-2">
    {#each wizard.steps as id, i}
      {@const done = i < wizard.index}
      {@const current = i === wizard.index}
      <li
        class="flex items-center gap-2 {i < wizard.steps.length - 1 ? 'flex-1' : ''}"
        aria-current={current ? "step" : undefined}
      >
        <span
          class="grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold ring-1 transition-colors
            {current
            ? 'bg-primary text-on-primary ring-primary'
            : done
              ? 'bg-primary/10 text-primary ring-primary/40'
              : 'text-muted ring-line'}"
        >
          {#if done}
            <svg viewBox="0 0 20 20" class="size-3.5" fill="currentColor" aria-hidden="true">
              <path
                fill-rule="evenodd"
                d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
                clip-rule="evenodd"
              />
            </svg>
          {:else}
            {i + 1}
          {/if}
        </span>
        <span class="hidden text-sm sm:inline {current ? 'font-medium text-fg' : 'text-muted'}">
          {t(`steps.${id}.label`)}
        </span>
        {#if i < wizard.steps.length - 1}
          <span class="h-px flex-1 {done ? 'bg-primary/40' : 'bg-line'}"></span>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
