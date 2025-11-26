import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Importa tu router
import './assets/style.css'
import './assets/menu.css'

createApp(App)
  .use(router) // Usa el router
  .mount('#app')