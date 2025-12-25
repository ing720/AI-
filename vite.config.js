import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { viteImagemin } from 'vite-plugin-imagemin'
import { visualizer } from 'rollup-plugin-visualizer'
import { externalizeDeps } from 'vite-plugin-externals'
import { ViteImageTools } from 'vite-imagetools'

export default defineConfig({
  plugins: [
    // 图片优化 - webp批量转换 + 自适应尺寸
    ViteImageTools({
      defaultDirectives: (url) => {
        const webpUrl = url.replace(/\.(jpg|jpeg|png)$/i, '.webp')
        return new URL(`${webpUrl}?w=400&format=webp`, import.meta.url).href
      }
    }),
    
    // PWA支持
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}']
      }
    }),
    
    // 图片压缩
    viteImagemin({
      mozjpeg: { quality: 80 },
      pngquant: { quality: [0.65, 0.8] },
      svgo: { plugins: [{ name: 'removeViewBox', active: false }] }
    }),
    
    // CDN外部化
    externalizeDeps({
      externals: {
        'axios': 'https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js',
        'md5': 'https://cdn.jsdelivr.net/npm/blueimp-md5@2.19.0/js/md5.min.js'
      }
    }),
    
    // 构建分析
    visualizer({
      filename: 'stats.html',
      open: true,
      gzipSize: true
    })
  ],
  
  build: {
    // 代码分割 - 路由级chunk
    rollupOptions: {
      input: {
        main: './index.html'
      },
      output: {
        manualChunks: {
          'home': ['./src/pages/Home.vue'],
          'pets': ['./src/pages/Pets.vue'], 
          'interaction': ['./src/pages/Interaction.vue']
        }
      }
    },
    
    // 压缩优化
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    
    // 包大小控制
    chunkSizeWarningLimit: 200,
    assetsInlineLimit: 4096
  },
  
  // 优化设置
  optimizeDeps: {
    include: ['vue', 'gsap']
  }
})