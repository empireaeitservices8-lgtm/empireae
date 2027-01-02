export const PRELOADER_SESSION_KEY = "empireae:preloader:seen";
export const PRELOADER_STATE_ATTR = "preloader";

const IS_PRODUCTION = process.env.NODE_ENV === "production";

/**
 * Inline pre-paint script for RootLayout <head>.
 * In production, prevents a flash of the preloader on repeat loads within the same session.
 * In development, disabled so the preloader always displays on every refresh.
 */
export const PRELOADER_INIT_SCRIPT = IS_PRODUCTION
  ? `try{if(sessionStorage.getItem("${PRELOADER_SESSION_KEY}")==="1"){document.documentElement.dataset.${PRELOADER_STATE_ATTR}="done";}}catch{}`
  : "";

let cachedInitialSeen: boolean | null = null;

export function hasSeenPreloader(): boolean {
  if (!IS_PRODUCTION) return false;
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Stable per-page-load snapshot for useSyncExternalStore.
 * In development this is always false. In production it reads sessionStorage
 * once on boot so marking "seen" later cannot retrigger or abort an active run.
 */
export function getInitialPreloaderSeen(): boolean {
  if (!IS_PRODUCTION) return false;
  if (typeof window === "undefined") return false;
  if (cachedInitialSeen === null) {
    cachedInitialSeen = hasSeenPreloader();
  }
  return cachedInitialSeen;
}

export function markPreloaderSeen(): void {
  if (!IS_PRODUCTION) return;
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }
}

export function resetPreloaderSession(): void {
  cachedInitialSeen = false;
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(PRELOADER_SESSION_KEY);
    delete document.documentElement.dataset[PRELOADER_STATE_ATTR];
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }
}

export function setPreloaderDocumentState(
  state: "loading" | "exiting" | "done"
): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset[PRELOADER_STATE_ATTR] = state;
}

/** No-op subscription for useSyncExternalStore (reads initial boot snapshot). */
export function subscribePreloaderSession(): () => void {
  return () => {};
}
