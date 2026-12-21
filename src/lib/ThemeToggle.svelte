<script lang="ts">
  import Sun from "@lucide/svelte/icons/sun";
  import Moon from "@lucide/svelte/icons/moon";
  import SunMoon from "@lucide/svelte/icons/sun-moon";
  import Check from "@lucide/svelte/icons/check";
  import Menu from "./Menu.svelte";
  import { theme, THEMES } from "./theme.svelte";
  import { t } from "../i18n/i18n.svelte";

  const icons = { auto: SunMoon, light: Sun, dark: Moon };
</script>

<Menu label={t("themeToggle.label")}>
  {#snippet trigger()}
    {@const Icon = icons[theme.preference]}
    <Icon class="size-4" aria-hidden="true" />
  {/snippet}
  {#snippet items(close)}
    {#each THEMES as option}
      {@const Icon = icons[option]}
      <button
        role="menuitemradio"
        aria-checked={theme.preference === option}
        class="menu-item"
        onclick={() => {
          theme.set(option);
          close();
        }}
      >
        <Icon class="size-4 text-muted" aria-hidden="true" />
        <span class="flex-1">{t(`themeToggle.${option}`)}</span>
        {#if theme.preference === option}<Check class="size-4 text-primary" aria-hidden="true" />{/if}
      </button>
    {/each}
  {/snippet}
</Menu>
