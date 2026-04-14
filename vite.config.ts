import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'https://api-preprod.txninfra.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      '/qr-api': {
        target: 'https://services-cboi-uat.isupay.in',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/qr-api/, ''),
      },
    },
  },
});
