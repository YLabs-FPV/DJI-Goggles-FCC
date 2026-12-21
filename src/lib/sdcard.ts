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
