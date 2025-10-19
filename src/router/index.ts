import { createRouter, createWebHistory } from 'vue-router'
import App from '@/App.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
 {
      path: '/', // 根路径，对应首页
      name: 'home',
      component: App
    },


  ],
})

export default router
