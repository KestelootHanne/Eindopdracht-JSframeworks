<script setup></script>

<template>
  <main>
    <h1>Overzicht</h1>
    <p>Hier komen alle producten met de filters.</p>

    <!-- tijdelijke testlink naar een detailpagina -->
    <RouterLink :to="{ name: 'detail', params: { sku: 'TT-VX30' } }">
      Bekijk de Groove VX-30
    </RouterLink>
  </main>
</template>
