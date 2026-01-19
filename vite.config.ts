import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.VITE_PAYPAL_CLIENT_ID_VISIONARY': JSON.stringify(env.VITE_PAYPAL_CLIENT_ID_VISIONARY),
      'process.env.VITE_PAYPAL_PLAN_ID_VISIONARY': JSON.stringify(env.VITE_PAYPAL_PLAN_ID_VISIONARY),
      'process.env.VITE_PAYPAL_CLIENT_ID_DEALER': JSON.stringify(env.VITE_PAYPAL_CLIENT_ID_DEALER),
      'process.env.VITE_PAYPAL_PLAN_ID_DEALER': JSON.stringify(env.VITE_PAYPAL_PLAN_ID_DEALER),
      'process.env.VITE_PAYPAL_CLIENT_ID_MARKETER': JSON.stringify(env.VITE_PAYPAL_CLIENT_ID_MARKETER),
      'process.env.VITE_PAYPAL_PLAN_ID_MARKETER': JSON.stringify(env.VITE_PAYPAL_PLAN_ID_MARKETER)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});
