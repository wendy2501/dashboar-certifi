<template>
  <div class="chart-card large-chart"> <!-- Usa la clase global .chart-card y .large-chart -->
    <h4>Gráfico de Certificados por Mes</h4>
    <canvas ref="myChart"></canvas>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import Chart from 'chart.js/auto'

const myChart = ref(null)

onMounted(() => {
  if (myChart.value) {
    new Chart(myChart.value, {
      type: 'bar',
      data: {
        labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
        datasets: [{
          label: 'Certificados Emitidos',
          data: [30, 50, 80, 65, 90, 70],
          backgroundColor: [
            'rgba(0, 123, 255, 0.6)', // Azul
            'rgba(40, 167, 69, 0.6)',  // Verde
            'rgba(255, 193, 7, 0.6)',  // Amarillo
            'rgba(220, 53, 69, 0.6)',  // Rojo
            'rgba(108, 117, 125, 0.6)',// Gris
            'rgba(23, 162, 184, 0.6)'  // Turquesa
          ],
          borderColor: [
            'rgba(0, 123, 255, 1)',
            'rgba(40, 167, 69, 1)',
            'rgba(255, 193, 7, 1)',
            'rgba(220, 53, 69, 1)',
            'rgba(108, 117, 125, 1)',
            'rgba(23, 162, 184, 1)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false, // Permite que el gráfico se ajuste al tamaño del contenedor
        scales: {
          y: {
            beginAtZero: true
          }
        },
        plugins: {
          legend: {
            display: false // Oculta la leyenda si solo hay un dataset
          }
        }
      }
    })
  }
})
</script>

<style>
/* Hemos eliminado el <style scoped> para que los estilos de style.css se apliquen. */
/* El contenedor .chart-card se estilizará desde style.css. */
</style>