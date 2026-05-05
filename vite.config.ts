import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GITHUB PAGES SETUP:
// - For a user/org site (username.github.io): set base to '/'
// - For a project site (username.github.io/repo-name): set base to '/repo-name/'
// Set via the VITE_BASE_URL environment variable or edit directly below.
//
// THREE.JS: Already installed. Import from 'three' in any component.
// Example: import * as THREE from 'three'

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_URL ?? '/Game-Dev-Archive/',
})
