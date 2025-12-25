import { createApp } from 'vue'
import { createSSRApp } from 'vue'
import { createRouter } from './router'
import { useHead, useSeoMeta } from '@unhead/vue'
import App from './App.vue'

// SSG集成
const isSSR = typeof window === 'undefined'
const app = isSSR ? createSSRApp(App) : createApp(App)

// 路由
const router = createRouter()
app.use(router)

// SEO元数据自动化
router.beforeEach((to) => {
  const meta = {
    title: to.meta?.title || 'AI宠物商店',
    description: getMetaDescription(to.name),
    ogImage: getOgImage(to.name),
    canonical: `https://aipetstore.com${to.path}`,
    keywords: '宠物,AI,互动,狗狗,虚拟宠物,养宠知识'
  }
  
  useSeoMeta(meta)
})

// 动态meta生成
function getMetaDescription(routeName) {
  const descriptions = {
    Home: 'AI宠物商店 - 选择你的虚拟宠物伙伴，体验温暖陪伴。8种热门犬种，专业养宠知识，互动游戏体验。',
    Pets: '选择宠物 - 8种精选犬种等你来互动。金毛、哈士奇、柯基等，详细信息助你做出最佳选择。',
    Interaction: '宠物互动 - 与你的虚拟宠物进行深度互动。喂食、玩耍、训练，获得经验和金币，解锁成就徽章。'
  }
  return descriptions[routeName] || descriptions.Home
}

function getOgImage(routeName) {
  const images = {
    Home: 'https://aipetstore.com/og-home.jpg',
    Pets: 'https://aipetstore.com/og-pets.jpg', 
    Interaction: 'https://aipetstore.com/og-interaction.jpg'
  }
  return images[routeName] || images.Home
}

// 社交分享优化
const setupSocialShare = () => {
  if (typeof window !== 'undefined') {
    // 微信分享配置
    if (typeof wx !== 'undefined') {
      wx.config({
        debug: false,
        jsApiList: ['updateAppMessageShareData', 'updateTimelineShareData']
      })
      
      wx.ready(() => {
        wx.updateAppMessageShareData({
          title: document.title,
          desc: getMetaDescription(router.currentRoute.value.name),
          imgUrl: getOgImage(router.currentRoute.value.name),
          link: window.location.href
        })
      })
    }
    
    // Twitter Card
    const twitterMeta = document.createElement('meta')
    twitterMeta.name = 'twitter:card'
    twitterMeta.content = 'summary_large_image'
    document.head.appendChild(twitterMeta)
  }
}

// PWA安装提示
const registerSW = async () => {
  if ('serviceWorker' in navigator) {
    const registration = await navigator.serviceWorker.register('/sw.js')
    console.log('SW registered:', registration)
  }
}

app.mount('#app')

// 客户端初始化
if (!isSSR) {
  setupSocialShare()
  registerSW()
}