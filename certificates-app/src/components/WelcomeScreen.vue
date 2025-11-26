<template>
  <div id="welcome-screen" class="screen active">
    <div class="welcome-content">
      <h1>Bienvenido a tu Dashboard</h1>
      <p>Explora tus certificados, usuarios y métricas clave en un solo lugar.</p>

      <div class="welcome-menu">
        <ul>
          <li>
            <button @click="emit('enter-dashboard')" class="menu-button">
              Entrar al Dashboard
            </button>
          </li>
          <!-- Puedes añadir más opciones aquí si lo deseas -->
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineEmits } from 'vue'

const emit = defineEmits(['enter-dashboard'])
</script>

<style scoped>
/* No necesitamos estilos scoped aquí, ya que los estilos de #welcome-screen
   y .screen.active, .welcome-content, .menu-button, etc.,
   ya están definidos en tu archivo global style.css.
   Si quisieras añadir estilos muy específicos y que no se sobrescriban,
   podrías hacerlo aquí. */
</style>