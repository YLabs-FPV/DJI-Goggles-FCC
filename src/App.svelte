<script lang="ts">
  import { isSupported, pickCard, isUnlocked, unlock, lock } from "./lib/sdcard";

  const devices = [
    "O3 Air Unit",
    "O4 Air Unit Pro",
    "O4 Air Unit Lite",
    "Goggles 2",
    "Goggles Integra",
    "Goggles 3",
    "Goggles N3",
  ];

  const steps = [
    { title: "Format the card", body: "Insert a microSD card into your goggles and format it from the menu." },
    { title: "Connect to this computer", body: "Use an SD card reader and select the card below." },
    { title: "Apply the change", body: "The tool writes or removes a single marker file on the card." },
    {
      title: "Insert into the goggles",
      body: "Eject the card safely and put it back in. The setting is picked up on boot.",
    },
  ];

  let card = $state<FileSystemDirectoryHandle | null>(null);
  let unlocked = $state(false);
  let busy = $state(false);
  let error = $state<string | null>(null);

  async function run(action: () => Promise<void>) {
    busy = true;
    error = null;
    try {
      await action();
    } catch (e) {
      error = e instanceof Error ? e.message : String(e);
    } finally {
      busy = false;
    }
  }

  const select = () =>
    run(async () => {
      const handle = await pickCard();
      if (!handle) return;
      unlocked = await isUnlocked(handle);
      card = handle;
    });

  const toggle = () =>
    run(async () => {
      if (!card) return;
      if (unlocked) await lock(card);
      else await unlock(card);
      unlocked = await isUnlocked(card);
    });
</script>

<div class="mx-auto flex min-h-screen max-w-3xl flex-col px-5 sm:px-8">
  <header class="flex items-center justify-between border-b border-line py-6">
    <div class="flex items-center gap-3">
      <span class="grid size-8 place-items-center rounded-md bg-accent/10 text-accent ring-1 ring-accent/30">
        <svg viewBox="0 0 24 24" class="size-4" fill="currentColor" aria-hidden="true">
          <path d="M13.5 2 5 13.5h5.5L9.5 22 19 9.5h-5.8z" />
        </svg>
      </span>
      <span class="text-sm font-semibold tracking-tight text-white">FCC Unlock</span>
    </div>
    <a
      href="https://github.com/YarosMallorca/DJI-Goggles-FCC"
      class="text-sm text-zinc-400 transition-colors hover:text-white"
      target="_blank"
      rel="noreferrer"
    >
      GitHub
    </a>
  </header>

  <main class="flex-1 py-14">
    <section>
      <h1 class="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Extend your FPV range with FCC mode
      </h1>
      <p class="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-zinc-400">
        Enable FCC transmit power on compatible DJI systems by writing one marker file to a microSD card. Everything
        runs locally in your browser.
      </p>
    </section>

    <section class="mt-8">
      <h2 class="text-sm font-medium text-white">Compatible hardware</h2>
      <ul class="mt-5 flex flex-wrap gap-2">
        {#each devices as device}
          <li class="rounded-md border border-line bg-panel px-3 py-1.5 text-sm text-zinc-300">{device}</li>
        {/each}
      </ul>
    </section>

    <section class="mt-12 rounded-xl border border-line bg-panel">
      <div class="border-b border-line px-6 py-4">
        <h2 class="text-sm font-medium text-white">SD card</h2>
      </div>

      <div class="px-6 py-6">
        {#if !isSupported}
          <div role="alert" class="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
            <p class="font-medium">Browser not supported</p>
            <p class="mt-1 text-amber-200/80">
              This tool needs the File System Access API. Open this page in Chrome, Edge, or Opera on a desktop.
            </p>
          </div>
        {:else if !card}
          <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p class="text-sm text-zinc-400">Select the root of your SD card to check its current state.</p>
            <button
              onclick={select}
              disabled={busy}
              class="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200 disabled:opacity-50"
            >
              Select SD card
            </button>
          </div>
        {:else}
          <div class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex items-center gap-3" aria-live="polite">
              <span
                class="size-2.5 rounded-full {unlocked
                  ? 'bg-emerald-400 shadow-[0_0_0_4px_rgb(52_211_153/0.15)]'
                  : 'bg-zinc-500'}"
              ></span>
              <div>
                <p class="text-sm font-medium text-white">
                  {unlocked ? "FCC mode enabled" : "FCC mode not enabled"}
                </p>
                <p class="mt-0.5 text-sm text-zinc-400">
                  {#if unlocked}
                    Eject the card and insert it into your goggles.
                  {:else}
                    <span class="font-mono text-xs">{card.name || "Card"}</span> is ready.
                  {/if}
                </p>
              </div>
            </div>

            <div class="flex shrink-0 gap-2">
              <button
                onclick={select}
                disabled={busy}
                class="rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 disabled:opacity-50"
              >
                Change card
              </button>
              <button
                onclick={toggle}
                disabled={busy}
                class="rounded-lg px-4 py-2.5 text-sm font-medium transition-colors disabled:opacity-50 {unlocked
                  ? 'bg-red-500/10 text-red-300 ring-1 ring-red-500/30 hover:bg-red-500/20'
                  : 'bg-accent text-zinc-950 hover:bg-sky-300'}"
              >
                {unlocked ? "Disable FCC mode" : "Enable FCC mode"}
              </button>
            </div>
          </div>
        {/if}

        {#if error}
          <p role="alert" class="mt-4 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>
        {/if}
      </div>
    </section>

    <section class="mt-14">
      <h2 class="text-sm font-medium text-white">How it works</h2>
      <ol class="mt-5 divide-y divide-line border-y border-line">
        {#each steps as step, i}
          <li class="flex gap-4 py-4">
            <span class="mt-0.5 w-5 shrink-0 font-mono text-sm text-zinc-500">{i + 1}</span>
            <div>
              <p class="text-sm font-medium text-white">{step.title}</p>
              <p class="mt-1 text-sm leading-relaxed text-zinc-400">{step.body}</p>
            </div>
          </li>
        {/each}
      </ol>
    </section>
  </main>

  <footer class="border-t border-line py-6 text-xs leading-relaxed text-zinc-500">
    Use at your own risk. Operating outside your region's regulations may be illegal; you are responsible for complying
    with local laws. Not affiliated with or endorsed by DJI.
  </footer>
</div>
