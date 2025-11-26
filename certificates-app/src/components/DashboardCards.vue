<template>
  <!-- El contenedor padre ya se define en Dashboard.vue con .kpi-cards -->
  <div class="card">
    <p>Certificados</p>
    <span class="kpi-value">{{ totalCertificados }}</span>
  </div>
  <div class="card">
    <p>Pendientes</p>
    <span class="kpi-value">{{ totalPendientes }}</span>
  </div>
  <div class="card">
    <p>Usuarios</p>
    <span class="kpi-value">{{ totalUsuarios }}</span>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  totalCertificados: {
    type: Number,
    default: 120
  },
  totalPendientes: {
    type: Number,
    default: 12
  },
  totalUsuarios: {
    type: Number,
    default: 45
  }
})
</script>

<style>
/* Hemos eliminado el <style scoped> para que los estilos de style.css se apliquen. */
/* El contenedor .kpi-cards y los .card individuales se estilizarán desde style.css. */
</style>