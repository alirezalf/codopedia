
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // افزایش حد هشدار سایز فایل به ۲۰۰۰ کیلوبایت (۲ مگابایت)
    // با توجه به اینکه دیتای متنی زیادی در پروژه دارید، این حجم طبیعی است.
    chunkSizeWarningLimit: 2000, 
    rollupOptions: {
      output: {
        // تقسیم‌بندی دستی فایل‌ها برای کش شدن بهتر در مرورگر
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-ui': ['lucide-react', 'canvas-confetti'],
          'vendor-utils': ['fuse.js', 'docx', 'file-saver'],
          'vendor-syntax': ['react-syntax-highlighter'],
        },
      },
    },
  },
});
