import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import '@akoma/styles/index.css'
import '@akoma/styles/themes/pine.css'
import '@akoma/styles/fonts.css'
import './styles/docs.css'

createApp(App).use(router).mount('#app')
