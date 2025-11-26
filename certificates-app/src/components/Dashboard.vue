<template>
  <div class="dashboard-content-area"> <!-- Un contenedor para el contenido específico del dashboard -->
    <div class="kpi-cards"> <!-- Usa la clase global .kpi-cards para el contenedor de tarjetas -->
      <DashboardCards />
    </div>

    <div class="charts-row"> <!-- Usa la clase global .charts-row para el contenedor de gráficos -->
      <DashboardChart />
      <!-- Si tuvieras otro gráfico, lo pondrías aquí como otro <DashboardChart /> -->
      <!-- Por ejemplo, un gráfico de dona o medidor -->
      <div class="chart-card">
        <h4>Progreso General</h4>
        <!-- Aquí iría tu componente de medidor de porcentaje si lo creas -->
        <div class="gauge-chart-container">
          <div class="gauge-value">68%</div>
        </div>
      </div>
    </div>


  </div>
</template>

<script setup>
import DashboardCards from './DashboardCards.vue'
import DashboardChart from './DashboardChart.vue'
</script>

<style>
/* Hemos eliminado el <style scoped> para que los estilos de style.css se apliquen. */
/* Puedes añadir estilos aquí si son específicos y no están en style.css. */
.dashboard-content-area {
  padding: 25px; /* Añade un padding para que no esté pegado a la Navbar */
  display: flex;
  flex-direction: column;
  gap: 25px; /* Espacio entre las filas de kpi-cards, charts-row, etc. */
}
</style>