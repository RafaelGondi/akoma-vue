import { createApp } from 'vue'
import { Akoma, ptBR } from '@rafael_dias/akoma'
import '@fontsource-variable/dm-sans/opsz.css'
import '@rafael_dias/akoma/style.css'
import './style.css'
import App from './App.vue'
import { router } from './router'

createApp(App).use(router).use(Akoma, { labels: ptBR }).mount('#app')
