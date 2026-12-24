import type { ContactFormValues } from '../types/contact';
import { ApiError, delay, shouldSimulateFailure } from './fakeNetwork';

export const CONTACT_LATENCY_MS = 1200;

// Set in .env.local (local) and in Vercel's Environment Variables (live site)
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

/*
 * Sends a contact message.
 * - With VITE_FORMSPREE_ENDPOINT set: really sends it via Formspree (arrives by email).
 * - Without it: demo mode, a fake delay that resolves successfully.
 * - ?fail=contact in the URL: always fails, to demo the error state.
 */
export const sendContactMessage = async (values: ContactFormValues): Promise<void> => {
    if (shouldSimulateFailure('contact')) {
        await delay(CONTACT_LATENCY_MS);
        throw new ApiError('Simulated failure while sending the message');
    }

    if (!FORMSPREE_ENDPOINT) {
        await delay(CONTACT_LATENCY_MS); // demo mode
        return;
    }

    const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
    });

    if (!response.ok) {
        throw new ApiError(`The message could not be sent (HTTP ${response.status})`);
    }
};
