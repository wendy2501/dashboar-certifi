import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../components/Dashboard.vue'
// Importa otros componentes que quieras como rutas

const routes = [
  { path: '/', name: 'Dashboard', component: Dashboard },
  // { path: '/certificados', name: 'Certificados', component: CertificadosComponent },
  // { path: '/ajustes', name: 'Ajustes', component: AjustesComponent },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router