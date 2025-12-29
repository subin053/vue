import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/component',
      component:() => import('@/views/component.vue')}
      ,{
      path: '/pg98',
      component:() => import('@/views/pg98.vue')
    },
    {path: '/pg103',
      component:() => import('@/views/pg103.vue')
    },
    {path: '/ms1',
      component:() => import('@/views/mission/ms1.vue')
    },
    {path: '/pg108',
      component:() => import('@/views/pg108.vue')
    }
  ],
})

export default router
