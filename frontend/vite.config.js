import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import crypto from 'crypto';

// Fallback for Node 18 OpenSSL 3.0 hash issue with Vite 5
const origCreateHash = crypto.createHash;
crypto.createHash = (algorithm) => origCreateHash(algorithm === 'md4' ? 'sha256' : algorithm);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
