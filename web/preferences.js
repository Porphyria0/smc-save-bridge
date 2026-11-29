// Only this boolean UI preference is persisted. No account data is accepted.
const KEY = 'smc-save-bridge:hide-community-prompt';
export function readCommunityPreference() {
  try { return window.localStorage.getItem(KEY) === '1'; } catch { return false; }
}
export function saveCommunityPreference(hide) {
  try {
    if (hide === true) window.localStorage.setItem(KEY, '1');
    else window.localStorage.removeItem(KEY);
  } catch { /* Storage unavailable: retain only the in-memory choice. */ }
}
