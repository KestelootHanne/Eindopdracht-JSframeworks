<script setup>
import HeroBanner from '../components/HeroBanner.vue'
import ShopToolbar from '../components/ShopToolbar.vue'
import ProductList from '../components/ProductList.vue'
import turntables from '../assets/turntables.json'
import ringsPattern from '../assets/patterns/home-rings.svg'

// filterknoppen uit Figma, de filterlogica komt later
const filters = ['All', 'Vinyl', 'Hi-fi', 'Bluetooth', 'Belt drive']
</script>

<template>
  <main>
    <HeroBanner
      title="Drop the needle"
      subtitle="Turntables, vinyl and everything 70s, picked for a warm sound."
    />

    <!-- id="shop" zodat de Shop-link in de navigatie hiernaartoe scrollt -->
    <section id="shop" class="c-shop" aria-labelledby="shop-title">
      <!-- 70's ringen linksonder, half buiten beeld en tot tegen de footer (Figma "Group 3") -->
      <img
        :src="ringsPattern"
        alt=""
        aria-hidden="true"
        class="c-shop__rings"
        width="600"
        height="600"
      />

      <div class="c-shop__inner">
        <div class="c-shop__header">
          <h2 id="shop-title" class="c-shop__title">The record shop</h2>
          <p class="c-shop__intro">
            Browse by genre, price and finish. Every record is checked before it ships.
          </p>
        </div>

        <ShopToolbar :filters="filters" active-filter="All" />

        <p class="c-shop__count">Showing {{ turntables.length }} of {{ turntables.length }} records</p>

        <ProductList :products="turntables" />
      </div>
    </section>
  </main>
</template>
