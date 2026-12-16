import { createRouter, createWebHistory } from 'vue-router'

export const navGroups = [
  {
    title: 'Foundation',
    items: [
      { path: '/', name: 'home', label: 'Overview' },
      { path: '/philosophy', name: 'philosophy', label: 'Guides' },
      { path: '/app', name: 'app', label: 'App preview' },
      { path: '/tokens', name: 'tokens', label: 'Tokens' },
    ],
  },
  {
    title: 'Components',
    items: [
      { path: '/components/account-card', name: 'account-card', label: 'AccountCard' },
      { path: '/components/ambient-bg', name: 'ambient-bg', label: 'AmbientBg' },
      { path: '/components/app-nav', name: 'app-nav', label: 'AppNav' },
      { path: '/components/badge', name: 'badge', label: 'Badge' },
      { path: '/components/button', name: 'button', label: 'Button' },
      { path: '/components/card', name: 'card', label: 'Card' },
      { path: '/components/chip', name: 'chip', label: 'Chip' },
      { path: '/components/confirm', name: 'confirm', label: 'Confirm' },
      { path: '/components/empty-state', name: 'empty-state', label: 'EmptyState' },
      { path: '/components/icon', name: 'icon', label: 'Icon' },
      { path: '/components/icon-button', name: 'icon-button', label: 'IconButton' },
      { path: '/components/input', name: 'input', label: 'Input' },
      { path: '/components/list', name: 'list', label: 'List' },
      { path: '/components/page-header', name: 'page-header', label: 'PageHeader' },
      { path: '/components/search-field', name: 'search-field', label: 'SearchField' },
      { path: '/components/segmented', name: 'segmented', label: 'Segmented' },
      { path: '/components/select', name: 'select', label: 'Select' },
      { path: '/components/sheet', name: 'sheet', label: 'Sheet' },
      { path: '/components/shimmer', name: 'shimmer', label: 'Shimmer' },
      { path: '/components/switch', name: 'switch', label: 'Switch' },
      { path: '/components/tab-bar', name: 'tab-bar', label: 'TabBar' },
      { path: '/components/textarea', name: 'textarea', label: 'Textarea' },
      { path: '/components/toast', name: 'toast', label: 'Toast' },
    ],
  },
] as const

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: () => import('./views/HomeView.vue') },
    { path: '/philosophy', component: () => import('./views/GuideView.vue') },
    { path: '/guides/:slug', component: () => import('./views/GuideView.vue') },
    { path: '/tokens', component: () => import('./views/TokensView.vue') },
    { path: '/demo/app', component: () => import('./views/DemoAppView.vue'), meta: { bare: true } },
    ...['account-card', 'app-nav', 'confirm', 'search-field', 'segmented', 'select', 'toast'].map((name) => ({
      path: `/components/${name}`,
      name,
      component: () => import('./views/SharedAppView.vue'),
    })),
    { path: '/app', component: () => import('./views/AppMoodView.vue') },
    { path: '/components/button', component: () => import('./views/ButtonView.vue') },
    { path: '/components/badge', component: () => import('./views/BadgeView.vue') },
    { path: '/components/chip', component: () => import('./views/ChipView.vue') },
    { path: '/components/card', component: () => import('./views/CardView.vue') },
    { path: '/components/list', component: () => import('./views/ListView.vue') },
    { path: '/components/icon', component: () => import('./views/IconView.vue') },
    { path: '/components/icon-button', component: () => import('./views/IconButtonView.vue') },
    { path: '/components/switch', component: () => import('./views/SwitchView.vue') },
    { path: '/components/tab-bar', component: () => import('./views/TabBarView.vue') },
    { path: '/components/sheet', component: () => import('./views/SheetView.vue') },
    { path: '/components/page-header', component: () => import('./views/PageHeaderView.vue') },
    { path: '/components/input', component: () => import('./views/InputView.vue') },
    { path: '/components/textarea', component: () => import('./views/TextareaView.vue') },
    { path: '/components/empty-state', component: () => import('./views/EmptyStateView.vue') },
    { path: '/components/shimmer', component: () => import('./views/ShimmerView.vue') },
    { path: '/components/ambient-bg', component: () => import('./views/AmbientBgView.vue') },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})
