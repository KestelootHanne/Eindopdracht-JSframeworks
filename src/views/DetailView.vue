<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import ProductGallery from '../components/ProductGallery.vue'
import StarRating from '../components/StarRating.vue'
import StockBadge from '../components/StockBadge.vue'
import FinishPicker from '../components/FinishPicker.vue'
import CartridgeOptions from '../components/CartridgeOptions.vue'
import CareBundle from '../components/CareBundle.vue'
import QuantityStepper from '../components/QuantityStepper.vue'
import FlowerButton from '../components/FlowerButton.vue'
import ProductSpecs from '../components/ProductSpecs.vue'
import BreadcrumbNav from '../components/BreadcrumbNav.vue'
import turntables from '../assets/turntables.json'
import placeholderPhoto from '../assets/images/turntable-placeholder.png'
import flowerBig from '../assets/patterns/detail-flower.svg'
import flowerSmall from '../assets/patterns/detail-flower-small.svg'
import heartIcon from '../assets/icons/heart-orange-large.svg'
import heartActiveIcon from '../assets/icons/heart-active.svg'
import { getShortName, getProductType, formatPrice } from '../utils/product.js'

// useRoute geeft toegang tot de parameters uit de URL (/product/:sku)
const route = useRoute()

// één pagina voor alle producten: zoek het product met de sku uit de URL
// computed, zodat de pagina mee verandert als de URL verandert
const product = computed(() => turntables.find((item) => item.sku === route.params.sku))

// --- keuzes van de gebruiker ---
const selectedFinishName = ref('')
const selectedCartridgeId = ref('')
const withBundle = ref(false)
const quantity = ref(1)
const isFavorite = ref(false)

// bij een ander product: alle keuzes terug naar de standaard
// immediate: ook meteen uitvoeren bij het openen van de pagina
watch(
  product,
  (newProduct) => {
    if (!newProduct) return
    // eerste afwerking die nog op voorraad is (anders gewoon de eerste)
    const firstInStock = newProduct.plinthFinishes.find((finish) => finish.stock > 0)
    selectedFinishName.value = (firstInStock ?? newProduct.plinthFinishes[0]).name
    selectedCartridgeId.value = newProduct.cartridgeUpgrades[0].id
    withBundle.value = false
    quantity.value = 1
    isFavorite.value = false
  },
  { immediate: true },
)

// ?? [0]: valt terug op de eerste optie als de naam (nog) niet bij dit product hoort
const selectedFinish = computed(
  () =>
    product.value.plinthFinishes.find((finish) => finish.name === selectedFinishName.value) ??
    product.value.plinthFinishes[0],
)
const selectedCartridge = computed(
  () =>
    product.value.cartridgeUpgrades.find((cartridge) => cartridge.id === selectedCartridgeId.value) ??
    product.value.cartridgeUpgrades[0],
)

// --- teksten die uit de data samengesteld worden ---
const shortName = computed(() => getShortName(product.value.name))
const subtitle = computed(() => {
  const type = getProductType(product.value.name)
  return type ? `${type} by ${product.value.manufacturer}` : `By ${product.value.manufacturer}`
})

// broodkruimels: Shop / categorie / productnaam
// de laatste categorie is de meest specifieke (bv. ["Audio", "Turntables"] geeft "Turntables")
const shopLink = { name: 'home', hash: '#shop' }
const breadcrumbs = computed(() => {
  if (!product.value) {
    return [{ label: 'Shop', to: shopLink }, { label: 'Not found' }]
  }
  return [
    { label: 'Shop', to: shopLink },
    { label: product.value.categories.at(-1), to: shopLink },
    { label: shortName.value },
  ]
})

// voorlopig één foto voor alles, de imageHints dienen als alt-tekst
const photos = computed(() =>
  product.value.imageHints.map((hint) => ({ src: placeholderPhoto, alt: hint })),
)

// --- prijzen ---
// bundelprijs = som van de losse prijzen min de korting, afgerond op centen
const bundlePrice = computed(() => {
  const bundle = product.value.careBundle
  const retail = bundle.contents.reduce((total, content) => total + content.retail, 0)
  return Math.round(retail * (100 - bundle.discountPercent)) / 100
})

// prijs van één toestel met alle gekozen opties
const unitPrice = computed(() => {
  let price = product.value.price.list
  price += selectedFinish.value.priceDelta
  price += selectedCartridge.value.price
  if (withBundle.value) price += bundlePrice.value
  return price
})

const totalPrice = computed(() => unitPrice.value * quantity.value)

// "€349 base + €30 Walnut Veneer · incl. 21% VAT"
const priceBreakdown = computed(() => {
  const parts = [`${formatPrice(product.value.price.list)} base`]
  if (selectedFinish.value.priceDelta > 0) {
    parts.push(`${formatPrice(selectedFinish.value.priceDelta)} ${selectedFinish.value.name}`)
  }
  if (selectedCartridge.value.price > 0) {
    parts.push(`${formatPrice(selectedCartridge.value.price)} ${selectedCartridge.value.name}`)
  }
  if (withBundle.value) {
    parts.push(`${formatPrice(bundlePrice.value)} ${product.value.careBundle.title}`)
  }
  return `${parts.join(' + ')} · incl. ${product.value.price.vat}% VAT`
})

// --- voorraad ---
// je kan niet meer kopen dan er van de gekozen afwerking én cartridge op voorraad is
const maxQuantity = computed(() =>
  Math.min(selectedFinish.value.stock, selectedCartridge.value.stock),
)
const canBuy = computed(() => product.value.stock.inStock && maxQuantity.value > 0)

// minder voorraad (bv. andere kleur gekozen): aantal mee verlagen
watch(maxQuantity, (max) => {
  if (quantity.value > max) quantity.value = Math.max(max, 1)
})

// --- levering ---
const deliveryText = computed(() => {
  const { days, cost, insured } = product.value.delivery
  const price = cost === 0 ? 'free' : formatPrice(cost)
  return `${days} days · ${price}${insured ? ', insured' : ''}`
})
const warrantyText = computed(() => {
  const years = product.value.legal.warrantyYears
  return years === 1 ? '1 year' : `${years} years`
})

// alles wat later in het winkelmandje moet (useCart komt later)
function addToCart() {
  const cartItem = {
    sku: product.value.sku,
    name: shortName.value,
    finish: selectedFinish.value.name,
    cartridge: selectedCartridge.value.id,
    withBundle: withBundle.value,
    quantity: quantity.value,
    unitPrice: unitPrice.value,
  }
  console.log('add to cart', cartItem)
}
</script>

<template>
  <main class="c-product-detail">
    <BreadcrumbNav class="o-container c-product-detail__breadcrumb" :items="breadcrumbs" />

    <!-- sku bestaat niet: melding in plaats van een lege pagina -->
    <div v-if="!product" class="o-container c-product-detail__not-found">
      <h1 class="c-product-detail__title">Record player not found</h1>
      <p class="c-product-detail__about">
        We could not find a product with code "{{ route.params.sku }}".
      </p>
      <RouterLink :to="{ name: 'home', hash: '#shop' }" class="c-product-detail__back">
        Back to the shop
      </RouterLink>
    </div>

    <article v-else class="o-container c-product-detail__inner">
      <div class="c-product-detail__media">
        <!-- key: bij een ander product begint de galerij opnieuw bij foto 1 -->
        <ProductGallery :key="product.sku" :photos="photos" />

        <!-- 70's bloemen onder de foto's (Figma "Flower") -->
        <div class="c-product-detail__flowers" aria-hidden="true">
          <img
            :src="flowerBig"
            alt=""
            class="c-product-detail__flower"
            width="386"
            height="416"
          />
          <img
            :src="flowerSmall"
            alt=""
            class="c-product-detail__flower-small"
            width="100"
            height="108"
          />
        </div>
      </div>

      <div class="c-product-detail__info">
        <ul class="c-product-detail__tags" aria-label="Labels">
          <li v-for="label in product.labels" :key="label" class="c-product-detail__tag">
            {{ label }}
          </li>
        </ul>

        <div class="c-product-detail__title-block">
          <h1 class="c-product-detail__title">{{ shortName }}</h1>
          <p class="c-product-detail__subtitle">{{ subtitle }}</p>
        </div>

        <div class="c-product-detail__rating-row">
          <StarRating
            :stars="product.customerRating.stars"
            :reviews="product.customerRating.numberOfReviews"
          />
          <StockBadge v-if="product.stock.inStock" label="In stock" />
          <StockBadge v-else label="Sold out" warning />
          <p v-if="product.stock.inStock" class="c-product-detail__small">
            {{ product.stock.quantity }} in stock · ships from {{ product.stock.warehouse }}
          </p>
        </div>

        <p class="c-product-detail__slogan">{{ product.slogan }}</p>
        <p class="c-product-detail__about">{{ product.about }}</p>

        <div class="c-product-detail__price">
          <p class="c-product-detail__price-total">{{ formatPrice(unitPrice) }}</p>
          <p class="c-product-detail__small">{{ priceBreakdown }}</p>
        </div>

        <FinishPicker v-model="selectedFinishName" :finishes="product.plinthFinishes" />

        <CartridgeOptions v-model="selectedCartridgeId" :options="product.cartridgeUpgrades" />

        <CareBundle v-model="withBundle" :bundle="product.careBundle" :price="bundlePrice" />

        <div class="c-product-detail__buy-row">
          <QuantityStepper
            v-model="quantity"
            :max="Math.max(maxQuantity, 1)"
            :label="shortName"
          />

          <FlowerButton :disabled="!canBuy" @click="addToCart">
            <template v-if="canBuy">Add to cart · {{ formatPrice(totalPrice) }}</template>
            <template v-else>Sold out</template>
          </FlowerButton>

          <button
            type="button"
            class="c-product-detail__favorite"
            aria-label="Favorite"
            :aria-pressed="isFavorite"
            @click="isFavorite = !isFavorite"
          >
            <img :src="isFavorite ? heartActiveIcon : heartIcon" alt="" width="32" height="32" />
          </button>
        </div>

        <dl class="c-product-detail__facts">
          <div>
            <dt>Delivery</dt>
            <dd>{{ deliveryText }}</dd>
          </div>
          <div>
            <dt>Warranty</dt>
            <dd>{{ warrantyText }}</dd>
          </div>
          <div>
            <dt>Returns</dt>
            <dd>{{ product.legal.returnDays }} days</dd>
          </div>
        </dl>
      </div>

      <!-- technische data, features en inhoud van de doos over de volle breedte -->
      <ProductSpecs
        class="c-product-detail__specs"
        :specs="product.technicalData"
        :features="product.keyFeatures"
        :formats="product.compatibleFormats"
        :contents="product.inTheBox"
      />
    </article>
  </main>
</template>
