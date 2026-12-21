/** Marker file the goggles look for on the SD card to enable FCC mode. */
const MARKER_FILE = "ham_cfg_support";

type DirectoryPicker = (options?: { mode?: "read" | "readwrite" }) => Promise<FileSystemDirectoryHandle>;

const picker = (window as unknown as { showDirectoryPicker?: DirectoryPicker }).showDirectoryPicker;

export const isSupported = typeof picker === "function";

export async function pickCard(): Promise<FileSystemDirectoryHandle | null> {
  try {
    return await picker!.call(window, { mode: "readwrite" });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return null;
    throw error;
  }
}

export type CardCheck = "dcim" | "misc" | "database";

const SQLITE_SIGNATURE = "SQLite format 3\0";

async function hasDirectory(dir: FileSystemDirectoryHandle, name: string): Promise<boolean> {
  try {
    await dir.getDirectoryHandle(name);
    return true;
  } catch {
    return false;
  }
}

/** The goggles keep a SQLite media index at MISC/dji_finfo.db on every card they format. */
async function hasMediaIndex(dir: FileSystemDirectoryHandle): Promise<boolean> {
  try {
    const misc = await dir.getDirectoryHandle("MISC");
    const file = await (await misc.getFileHandle("dji_finfo.db")).getFile();
    return (await file.slice(0, SQLITE_SIGNATURE.length).text()) === SQLITE_SIGNATURE;
  } catch {
    return false;
  }
}

/**
 * Heuristic check that the card was formatted by the goggles. Returns what is missing, so an empty
 * list means it looks right. Advisory only: it never throws and callers must not block on it.
 */
export async function inspectCard(dir: FileSystemDirectoryHandle): Promise<CardCheck[]> {
  const [dcim, misc, database] = await Promise.all([
    hasDirectory(dir, "DCIM"),
    hasDirectory(dir, "MISC"),
    hasMediaIndex(dir),
  ]);
  const missing: CardCheck[] = [];
  if (!dcim) missing.push("dcim");
  if (!misc) missing.push("misc");
  if (!database) missing.push("database");
  return missing;
}

export async function isUnlocked(dir: FileSystemDirectoryHandle): Promise<boolean> {
  try {
    await dir.getFileHandle(MARKER_FILE, { create: false });
    return true;
  } catch (error) {
    if (error instanceof DOMException && error.name === "NotFoundError") return false;
    throw error;
  }
}

export async function unlock(dir: FileSystemDirectoryHandle): Promise<void> {
  await dir.getFileHandle(MARKER_FILE, { create: true });
}

export async function lock(dir: FileSystemDirectoryHandle): Promise<void> {
  await dir.removeEntry(MARKER_FILE);
}
