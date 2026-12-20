import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// React Compiler is intentionally DISABLED for this assessment (Task 7):
// baseline and optimised builds must be compared without automatic memoisation.
// - babel-plugin-react-compiler is NOT installed (see package.json)
// - no compiler preset is passed to the React plugin below
//
// For reference, enabling it would look like this (do not uncomment):
// import babel from '@rolldown/plugin-babel'
// import react, { reactCompilerPreset } from '@vitejs/plugin-react'
// plugins: [react(), babel({ presets: [reactCompilerPreset()] })]

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
})