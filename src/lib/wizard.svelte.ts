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

export const STEP_IDS = ["prepare", "connect", "apply", "finish"] as const;
export type StepId = (typeof STEP_IDS)[number];

class Wizard {
  index = $state(0);
  card = $state.raw<FileSystemDirectoryHandle | null>(null);
  unlocked = $state(false);
  /** What the structure check found missing on the selected card. Advisory, never blocks. */
  missing = $state<CardCheck[]>([]);
  busy = $state(false);
  /** Translatable key for the friendly message, plus the browser's raw error for troubleshooting. */
  error = $state<{ key: CardErrorKey; detail: string } | null>(null);

  get step(): StepId {
    return STEP_IDS[this.index];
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
    if (this.index > 0) this.go(this.index - 1);
  }

  reset() {
    this.card = null;
    this.unlocked = false;
    this.missing = [];
    this.go(0);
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
