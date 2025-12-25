import { createRouter, createWebHistory } from 'vue-router'

// 懒加载路由 - 代码分割
const Home = () => import('./views/Home.vue')
const Pets = () => import('./views/Pets.vue')
const Interaction = () => import('./views/Interaction.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: 'AI宠物商店 - 首页', chunkName: 'home' }
  },
  {
    path: '/pets',
    name: 'Pets', 
    component: Pets,
    meta: { title: '选择宠物 - AI宠物商店', chunkName: 'pets' }
  },
  {
    path: '/interaction',
    name: 'Interaction',
    component: Interaction, 
    meta: { title: '宠物互动 - AI宠物商店', chunkName: 'interaction' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// 路由级代码分割
router.beforeEach((to, from, next) => {
  // 预加载下一个可能访问的页面
  if (from.name === 'Home' && to.name !== 'Pets') {
    import('./views/Pets.vue')
  }
  next()
})

export default router