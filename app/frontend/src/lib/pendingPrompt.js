import { MAX_PROMPT_LENGTH } from './links';

const KEY = 'atoms-pending-prompt';

/** Keeps the user's idea across the login round trip (the callback always lands on "/"). */
export function savePendingPrompt(prompt = '') {
  try {
    const value = prompt.trim().slice(0, MAX_PROMPT_LENGTH);
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage unavailable: the prompt is simply not restored after login.
  }
}

/** Returns and clears the saved idea, or null when nothing is pending. */
export function takePendingPrompt() {
  try {
    const value = localStorage.getItem(KEY);
    if (value !== null) localStorage.removeItem(KEY);
    return value;
  } catch {
    return null;
  }
}
