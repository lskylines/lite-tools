import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { tools } from '@/tools'
import HomeView from '@/views/HomeView.vue'

const toolRoutes: RouteRecordRaw[] = tools.map(tool => ({
  path: tool.path,
  name: tool.id,
  component: tool.component,
  meta: {
    toolId: tool.id,
    title: tool.name,
  },
}))

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: '全部工具',
      },
    },
    ...toolRoutes,
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const pageTitle = typeof to.meta.title === 'string' ? to.meta.title : '个人效率小工具箱'
  document.title = to.name === 'home'
    ? 'LiteTools — 个人效率小工具箱'
    : `${pageTitle} — LiteTools`
})

export default router
