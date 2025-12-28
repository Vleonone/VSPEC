import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    // Proxy API requests to Vercel dev server (run `vercel dev` for real AI)
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    // Use esbuild for faster minification
    minify: 'esbuild',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // Animation libraries
          'vendor-motion': ['motion'],
          // UI component libraries
          'vendor-radix': [
            '@radix-ui/react-dialog',
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-popover',
            '@radix-ui/react-tooltip',
            '@radix-ui/react-select',
            '@radix-ui/react-tabs',
            '@radix-ui/react-scroll-area',
          ],
          // MUI (if needed for specific pages)
          'vendor-mui': ['@mui/material', '@mui/icons-material'],
          // Flow diagram library
          'vendor-xyflow': ['@xyflow/react'],
          // Icons
          'vendor-icons': ['lucide-react'],
          // Syntax highlighting (heavy)
          'vendor-syntax': ['react-syntax-highlighter'],
          // Lottie animations
          'vendor-lottie': ['lottie-react'],
          // TipTap editor (large)
          'vendor-tiptap': [
            '@tiptap/react',
            '@tiptap/core',
            '@tiptap/extension-placeholder',
            '@tiptap/extension-text-align',
            '@tiptap/extension-underline',
            '@tiptap/extension-link',
            '@tiptap/extension-image',
            '@tiptap/extension-highlight',
            '@tiptap/extension-code-block',
            '@tiptap/extension-color',
          ],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
})
