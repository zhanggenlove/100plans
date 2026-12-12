import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { blogPosts } from './src/data/blog'

export default defineConfig(({ isSsrBuild }) => ({
  base: process.env.VITE_BASE ?? '/',
  build: { copyPublicDir: !isSsrBuild },
  plugins: [tailwindcss(), vue()],
  // Product pages only need links. Keep the article bodies in the journal's lazy chunk.
  define: {
    __BLOG_LINKS__: JSON.stringify(blogPosts.map(({ slug, title, tags }) => ({ slug, title, tags }))),
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
}))
