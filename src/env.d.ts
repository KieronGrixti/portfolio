/// <reference types="vite/client" />

/*
 * Types for our own environment variables. Only variables prefixed with VITE_
 * are exposed to browser code; anything else in .env stays private to the build.
 * Never put real secrets in VITE_ variables: they end up in the public bundle.
 */
interface ImportMetaEnv {
    // Formspree form endpoint, e.g. https://formspree.io/f/abcd1234 (optional: demo mode without it)
    readonly VITE_FORMSPREE_ENDPOINT?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
