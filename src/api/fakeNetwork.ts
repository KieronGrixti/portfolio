/*
 * Helpers that make the local data behave like a real (slow, sometimes failing)
 * backend, modelled on the class fakeServer.ts. This lets the UI show and test
 * its loading and error states, and lets you demo them on purpose.
 */

// Custom error so the UI can tell "our API failed" apart from programming bugs
export class ApiError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ApiError';
    }
}

export const delay = (ms: number): Promise<void> =>
    new Promise((resolve) => setTimeout(resolve, ms));

/*
 * Forced failures for demos: add ?fail=projects or ?fail=contact to the URL
 * (e.g. /projects?fail=projects) to see the error state without breaking anything.
 */
export const shouldSimulateFailure = (name: string): boolean =>
    new URLSearchParams(window.location.search).get('fail') === name;
