import { createRouter, createWebHistory } from 'vue-router'

export const navGroups = [
  {
    title: 'Foundation',
    items: [
      { path: '/', name: 'home', label: 'Overview' },
      { path: '/philosophy', name: 'philosophy', label: 'Guides' },
      { path: '/tokens', name: 'tokens', label: 'Tokens' },
    ],
  },
  {
    title: 'Themes',
    items: [{ path: '/themes/pine', name: 'pine', label: 'Pine' }],
  },
  {
    title: 'Components',
    items: [
      { path: '/components/ambient-bg', name: 'ambient-bg', label: 'AmbientBg' },
      { path: '/components/badge', name: 'badge', label: 'Badge' },
      { path: '/components/button', name: 'button', label: 'Button' },
      { path: '/components/calendar', name: 'calendar', label: 'Calendar' },
      { path: '/components/card', name: 'card', label: 'Card' },
      { path: '/components/chip', name: 'chip', label: 'Chip' },
      { path: '/components/divider', name: 'divider', label: 'Divider' },
      { path: '/components/empty-state', name: 'empty-state', label: 'EmptyState' },
      { path: '/components/fab', name: 'fab', label: 'Fab' },
      { path: '/components/icon', name: 'icon', label: 'Icon' },
      { path: '/components/icon-button', name: 'icon-button', label: 'IconButton' },
      { path: '/components/input', name: 'input', label: 'Input' },
      { path: '/components/list', name: 'list', label: 'List' },
      { path: '/components/page-header', name: 'page-header', label: 'PageHeader' },
      { path: '/components/progress', name: 'progress', label: 'Progress' },
      { path: '/components/sheet', name: 'sheet', label: 'Sheet' },
      { path: '/components/shimmer', name: 'shimmer', label: 'Shimmer' },
      { path: '/components/switch', name: 'switch', label: 'Switch' },
      { path: '/components/tab-bar', name: 'tab-bar', label: 'TabBar' },
      { path: '/components/textarea', name: 'textarea', label: 'Textarea' },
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
    { path: '/themes/pine', component: () => import('./views/PineView.vue') },
    { path: '/components/button', component: () => import('./views/ButtonView.vue') },
    { path: '/components/badge', component: () => import('./views/BadgeView.vue') },
    { path: '/components/chip', component: () => import('./views/ChipView.vue') },
    { path: '/components/card', component: () => import('./views/CardView.vue') },
    { path: '/components/list', component: () => import('./views/ListView.vue') },
    { path: '/components/progress', component: () => import('./views/ProgressView.vue') },
    { path: '/components/divider', component: () => import('./views/DividerView.vue') },
    { path: '/components/icon', component: () => import('./views/IconView.vue') },
    { path: '/components/icon-button', component: () => import('./views/IconButtonView.vue') },
    { path: '/components/switch', component: () => import('./views/SwitchView.vue') },
    { path: '/components/tab-bar', component: () => import('./views/TabBarView.vue') },
    { path: '/components/sheet', component: () => import('./views/SheetView.vue') },
    { path: '/components/page-header', component: () => import('./views/PageHeaderView.vue') },
    { path: '/components/fab', component: () => import('./views/FabView.vue') },
    { path: '/components/input', component: () => import('./views/InputView.vue') },
    { path: '/components/textarea', component: () => import('./views/TextareaView.vue') },
    { path: '/components/empty-state', component: () => import('./views/EmptyStateView.vue') },
    { path: '/components/shimmer', component: () => import('./views/ShimmerView.vue') },
    { path: '/components/ambient-bg', component: () => import('./views/AmbientBgView.vue') },
    { path: '/components/calendar', component: () => import('./views/CalendarView.vue') },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})
