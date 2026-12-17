import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/items', component: () => import('@/views/ItemsView.vue') },
    { path: '/settings', component: () => import('@/views/SettingsView.vue') },
    { path: '/:rest(.*)*', redirect: '/' },
  ],
})
