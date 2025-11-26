<template>
  <div>
    <!-- La Navbar se renderiza SIEMPRE, ya que está fuera de cualquier v-if/v-else -->
    <Navbar />

    <div v-if="showWelcomeScreen">
      <WelcomeScreen @enter-dashboard="handleEnterDashboard" />
    </div>
    <div v-else class="dashboard-layout-wrapper"> <!-- Añadimos un wrapper para el contenido del dashboard -->
      <div class="dashboard-container">
        <Sidebar />
        <div class="main-content">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import WelcomeScreen from './components/WelcomeScreen.vue'
import Sidebar from './components/Sidebar.vue'
import Navbar from './components/Navbar.vue'

const showWelcomeScreen = ref(true)

const handleEnterDashboard = () => {
  showWelcomeScreen.value = false
}
</script>

<style>
/* Deja este bloque <style> vacío o solo para estilos MUY generales
   que no estén en style.css o menu.css. */

/* Necesitamos ajustar el padding-top para el contenido del dashboard
   ya que la Navbar ahora está siempre presente y ocupa espacio. */
.dashboard-layout-wrapper {
  padding-top: 80px; /* Ajusta este valor al alto de tu Navbar */
}
</style>