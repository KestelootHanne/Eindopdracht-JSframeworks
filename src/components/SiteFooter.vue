<script setup>
import { RouterLink } from 'vue-router'
import SiteLogo from './SiteLogo.vue'

const links = [
  { label: 'Shop', to: { name: 'home', hash: '#shop' } },
  { label: 'About', to: { name: 'home', hash: '#about' } },
  { label: 'Contact', to: { name: 'home', hash: '#contact' } },
  { label: 'Returns', to: { name: 'home', hash: '#returns' } },
]
</script>

<template>
  <!-- footer uit Figma: logo, links en garantie-info, op elke pagina -->
  <footer class="c-site-footer">
    <div class="o-container c-site-footer__inner">
      <SiteLogo />

      <nav aria-label="Footer">
        <ul class="c-site-footer__links">
          <li v-for="link in links" :key="link.label">
            <RouterLink :to="link.to" class="c-site-footer__link">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <p class="c-site-footer__legal">2 years warranty · 30 days returns</p>
    </div>
  </footer>
</template>
