/*
 * Safe wrappers around localStorage. It can throw (private browsing, storage
 * full, disabled cookies), so every access is wrapped in try/catch and the
 * app simply falls back to defaults instead of crashing.
 */
export const loadFromStorage = <T>(key: string): T | undefined => {
    try {
        const raw = localStorage.getItem(key);
        return raw === null ? undefined : (JSON.parse(raw) as T);
    } catch {
        return undefined;
    }
};

export const saveToStorage = (key: string, value: unknown): void => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Ignore: persistence is a nice-to-have, not essential
    }
};
