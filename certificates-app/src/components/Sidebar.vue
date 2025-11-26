<template>
  <aside class="sidebar">
    <h2 class="sidebar-logo">Dashboard</h2> <!-- CAMBIADO: clase a sidebar-logo -->

    <ul class="menu">
      <li><router-link to="/">Inicio</router-link></li>
      <li><router-link to="/certificados">Certificados</router-link></li>
      <li><router-link to="/ajustes">Ajustes</router-link></li>
    </ul>
    <button class="reset-button">Resetear Filtros</button>
    <div class="filter-section search-filter">
      <h4>Buscar</h4>
      <input type="text" placeholder="Buscar..." />
    </div>
    <div class="filter-section">
      <h4>Estado</h4>
      <label><input type="checkbox" /> Activo</label>
      <label><input type="checkbox" /> Inactivo</label>
    </div>
    <div class="filter-section">
      <h4>Tipo</h4>
      <select>
        <option>Todos</option>
        <option>Certificado</option>
        <option>Curso</option>
      </select>
    </div>
  </aside>
</template>

<script setup>
</script>

<style>
/* Estilos para .menu y .sidebar-logo, que son específicos de la barra lateral */
.menu {
  list-style: none;
  padding: 0;
  margin-bottom: 25px;
}
.menu li {
  margin-bottom: 10px;
}
.menu a {
  color: #555;
  text-decoration: none;
  display: block;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background-color 0.3s ease, color 0.3s ease;
}
.menu a:hover {
  background-color: #e9ecef;
  color: #007bff;
}
.menu a.router-link-active {
  background-color: #007bff;
  color: white;
  font-weight: bold;
}
.sidebar-logo { /* Estilo específico para el logo de la barra lateral */
  font-size: 1.5em;
  font-weight: bold;
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}
</style>