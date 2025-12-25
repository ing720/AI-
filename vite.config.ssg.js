import { defineConfig } from 'vite-ssg'
import { VitePWA } from 'vite-plugin-pwa'
import { ViteSitemap } from 'vite-plugin-sitemap'

export default defineConfig({
  plugins: [
    // SSG配置
    ViteSsg({
      entry: './src/main.js',
      format: 'cjs',
      mock: false
    }),
    
    // PWA + SSG
    VitePWA({
      strategies: 'generateSW',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      manifest: {
        name: 'AI宠物商店',
        short_name: '宠物商店',
        description: '温暖的虚拟宠物互动平台',
        theme_color: '#F97316',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png', 
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    }),
    
    // 自动sitemap生成
    ViteSitemap({
      hostname: 'https://aipetstore.com',
      routes: [
        { url: '/', changefreq: 'daily', priority: 1.0 },
        { url: '/pets', changefreq: 'weekly', priority: 0.8 },
        { url: '/interaction', changefreq: 'weekly', priority: 0.7 },
        { url: '/encyclopedia', changefreq: 'monthly', priority: 0.6 },
        { url: '/usercenter', changefreq: 'monthly', priority: 0.5 }
      ]
    })
  ],
  
  build: {
    target: 'es2015',
    minify: 'terser',
    sourcemap: false
  }
})