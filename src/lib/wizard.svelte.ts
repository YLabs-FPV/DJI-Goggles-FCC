import {
  isSupported,
  pickCard,
  inspectCard,
  isUnlocked,
  unlock,
  lock,
  classifyError,
  VerificationError,
  type CardCheck,
  type CardErrorKey,
} from "./sdcard";

/** Automatic mode edits the card directly; manual mode hands the user the marker file to copy. */
export const STEPS = {
  auto: ["prepare", "connect", "apply", "finish"],
  manual: ["prepare", "manual", "finish"],
} as const;

export type Mode = keyof typeof STEPS;
export type StepId = (typeof STEPS)[Mode][number];

class Wizard {
  index = $state(0);
  mode = $state<Mode>("auto");
  card = $state.raw<FileSystemDirectoryHandle | null>(null);
  unlocked = $state(false);
  /** What the structure check found missing on the selected card. Advisory, never blocks. */
  missing = $state<CardCheck[]>([]);
  busy = $state(false);
  /** Translatable key for the friendly message, plus the browser's raw error for troubleshooting. */
  error = $state<{ key: CardErrorKey; detail: string } | null>(null);

  get steps(): readonly StepId[] {
    return STEPS[this.mode];
  }

  get step(): StepId {
    return this.steps[this.index];
  }

  get canContinue(): boolean {
    if (this.step === "prepare") return isSupported;
    if (this.step === "connect") return this.card !== null;
    return false;
  }

  next() {
    if (this.canContinue) this.go(this.index + 1);
  }

  back() {
    if (this.index === 0) return;
    if (this.step === "manual") {
      // Return to wherever the manual path was entered from.
      this.mode = "auto";
      this.go(isSupported ? 1 : 0);
      return;
    }
    this.go(this.index - 1);
  }

  reset() {
    this.mode = "auto";
    this.card = null;
    this.unlocked = false;
    this.missing = [];
    this.go(0);
  }

  /** Switches to the download-and-copy path, skipping the steps that need direct card access. */
  startManual() {
    this.mode = "manual";
    this.go(1);
  }

  /** The card can't be read in manual mode, so this only records that the user says they copied the file. */
  finishManual() {
    this.unlocked = true;
    this.go(this.index + 1);
  }

  selectCard() {
    return this.run(async () => {
      const handle = await pickCard();
      if (!handle) return;
      this.unlocked = await isUnlocked(handle);
      this.missing = await inspectCard(handle);
      this.card = handle;
      // A card that passes the check has nothing to review, so skip straight to applying.
      if (this.missing.length === 0) this.go(this.index + 1);
    });
  }

  /** Leaves an already-enabled card untouched and moves to the final step. */
  keep() {
    this.go(this.index + 1);
  }

  /** Enables or disables FCC mode on the selected card, then moves to the final step. */
  apply() {
    return this.run(async () => {
      if (!this.card) return;
      const target = !this.unlocked;
      if (target) await unlock(this.card);
      else await lock(this.card);
      // Re-read the card rather than trusting the write, so a silent failure never reads as success.
      if ((await isUnlocked(this.card)) !== target) throw new VerificationError();
      this.unlocked = target;
      this.go(this.index + 1);
    });
  }

  private go(index: number) {
    this.error = null;
    this.index = index;
  }

  private async run(action: () => Promise<void>) {
    this.busy = true;
    this.error = null;
    try {
      await action();
    } catch (e) {
      this.error = classifyError(e);
    } finally {
      this.busy = false;
    }
  }
}

export const wizard = new Wizard();
