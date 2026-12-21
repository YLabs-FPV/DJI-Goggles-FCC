<script lang="ts">
  import LanguagesIcon from "@lucide/svelte/icons/languages";
  import Check from "@lucide/svelte/icons/check";
  import Menu from "./Menu.svelte";
  import { i18n, languages, t, type Language } from "../i18n/i18n.svelte";

  const codes = Object.keys(languages) as Language[];
</script>

<Menu label={t("language.label")}>
  {#snippet trigger()}
    <LanguagesIcon class="size-4" aria-hidden="true" />
    <span class="uppercase">{i18n.lang}</span>
  {/snippet}
  {#snippet items(close)}
    {#each codes as code}
      <button
        role="menuitemradio"
        aria-checked={i18n.lang === code}
        class="menu-item"
        onclick={() => {
          i18n.set(code);
          close();
        }}
      >
        <span class="w-6 text-xs font-medium uppercase text-muted">{code}</span>
        <span class="flex-1">{languages[code]}</span>
        {#if i18n.lang === code}<Check class="size-4 text-primary" aria-hidden="true" />{/if}
      </button>
    {/each}
  {/snippet}
</Menu>
