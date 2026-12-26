<script setup>
import { ref, computed, reactive } from 'vue'
import BreadcrumbNav from '../components/BreadcrumbNav.vue'
import PageBanner from '../components/PageBanner.vue'
import CartOverview from '../components/CartOverview.vue'
import CheckoutStep from '../components/CheckoutStep.vue'
import FormField from '../components/FormField.vue'
import ChoiceCards from '../components/ChoiceCards.vue'
import OrderSummary from '../components/OrderSummary.vue'
import placeholderPhoto from '../assets/images/turntable-placeholder.png'

// broodkruimels: Shop / Cart, zoals op de detailpagina
const breadcrumbs = [{ label: 'Shop', to: { name: 'home', hash: '#shop' } }, { label: 'Cart' }]

// tijdelijke voorbeelddata uit het Figma-design: komt later uit de useCart composable
// ref: zo past de pagina zich aan als er een item verwijderd wordt
const cartItems = ref([
  {
    id: 'TT-VX30-walnut-red',
    name: 'Groove VX-30 Belt Drive Turntable',
    details: ['Plinth: Walnut Veneer', 'Cartridge: Studio MM'],
    // kortere teksten voor het besteloverzicht
    shortName: 'Groove VX-30 Turntable',
    shortDetails: 'Walnut · Studio MM',
    price: 458,
    photo: placeholderPhoto,
    quantity: 1,
  },
  {
    id: 'TT-VX30-care-kit',
    name: 'Vinyl Care Kit',
    details: ['Brush, cleaning gel, 25 sleeves', 'Bundle price, 20% off'],
    shortName: 'Vinyl Care Kit',
    shortDetails: 'Bundle',
    price: 26,
    photo: '',
    quantity: 1,
  },
])

// filter maakt een nieuwe lijst zonder het item met deze id
function removeItem(id) {
  cartItems.value = cartItems.value.filter((item) => item.id !== id)
}

const bannerSubtitle = computed(() => {
  const count = cartItems.value.length
  if (count === 0) return 'Your cart is empty · find something you like in the shop.'
  const items = count === 1 ? '1 item' : `${count} items`
  return `${items} · review your order, then fill in your details.`
})

// --- keuzes voor levering en betaling (Figma "Delivery method" en "Payment method") ---
const deliveryOptions = [
  { id: 'home', title: 'Home delivery', description: 'Insured · arrives in about 3 days', price: 9.9 },
  { id: 'pickup', title: 'Pick-up point', description: 'Choose a point near you · 3–4 days', price: 4.9 },
]

const paymentOptions = [
  { id: 'bancontact', title: 'Bancontact', description: 'Pay with your banking app' },
  { id: 'card', title: 'Credit card', description: 'Visa, Mastercard' },
  { id: 'paypal', title: 'PayPal', description: 'Pay with your PayPal account' },
]

// --- alles wat de klant invult ---
const form = reactive({
  email: '',
  phone: '',
  firstName: '',
  lastName: '',
  street: '',
  number: '',
  box: '',
  postcode: '',
  city: '',
  country: 'Belgium',
  delivery: 'home',
  payment: 'bancontact',
})

// verzendkosten van de gekozen leveringsmethode, voor het besteloverzicht
const deliveryCost = computed(
  () => deliveryOptions.find((option) => option.id === form.delivery).price,
)

// bestellen en de controle van het formulier komen later
function placeOrder() {
  console.log('place order', { ...form })
}
</script>

<template>
  <main class="c-cart-page">
    <div class="o-container">
      <BreadcrumbNav class="c-cart-page__breadcrumb" :items="breadcrumbs" />

      <PageBanner title="Cart & checkout" :subtitle="bannerSubtitle" />

      <!-- Figma "Columns": links de stappen, rechts het overzicht van de bestelling -->
      <!-- novalidate: geen standaardmeldingen van de browser, we tonen later eigen foutmeldingen -->
      <form class="c-cart-page__columns" novalidate @submit.prevent="placeOrder">
        <div class="c-cart-page__main">
          <CartOverview :items="cartItems" @remove="removeItem" />

          <CheckoutStep :step="2" title="Contact details">
            <div class="c-checkout-form__row c-checkout-form__row--half">
              <FormField
                id="email"
                v-model="form.email"
                label="Email"
                type="email"
                placeholder="anna@example.com"
                autocomplete="email"
              />
              <FormField
                id="phone"
                v-model="form.phone"
                label="Phone (optional)"
                type="tel"
                placeholder="+32 470 12 34 56"
                autocomplete="tel"
              />
            </div>
          </CheckoutStep>

          <CheckoutStep :step="3" title="Delivery address">
            <div class="c-checkout-form__row c-checkout-form__row--half">
              <FormField
                id="first-name"
                v-model="form.firstName"
                label="First name"
                placeholder="Anna"
                autocomplete="given-name"
              />
              <FormField
                id="last-name"
                v-model="form.lastName"
                label="Last name"
                placeholder="Peeters"
                autocomplete="family-name"
              />
            </div>

            <div class="c-checkout-form__row c-checkout-form__row--street">
              <FormField
                id="street"
                v-model="form.street"
                class="c-checkout-form__street"
                label="Street"
                placeholder="Veldstraat"
                autocomplete="address-line1"
              />
              <FormField
                id="number"
                v-model="form.number"
                class="c-checkout-form__number"
                label="Number"
                placeholder="12"
                autocomplete="off"
              />
              <FormField
                id="box"
                v-model="form.box"
                class="c-checkout-form__box"
                label="Box"
                placeholder="Optional"
                autocomplete="off"
              />
            </div>

            <div class="c-checkout-form__row c-checkout-form__row--city">
              <FormField
                id="postcode"
                v-model="form.postcode"
                class="c-checkout-form__postcode"
                label="Postcode"
                placeholder="8500"
                autocomplete="postal-code"
              />
              <FormField
                id="city"
                v-model="form.city"
                class="c-checkout-form__city"
                label="City"
                placeholder="Kortrijk"
                autocomplete="address-level2"
              />
              <FormField
                id="country"
                v-model="form.country"
                class="c-checkout-form__country"
                label="Country"
                autocomplete="country-name"
              />
            </div>

            <ChoiceCards
              v-model="form.delivery"
              legend="Delivery method"
              name="delivery"
              :options="deliveryOptions"
            />
          </CheckoutStep>

          <CheckoutStep :step="4" title="Payment method">
            <!-- de stap heeft al een zichtbare titel, de legend is enkel voor schermlezers -->
            <ChoiceCards
              v-model="form.payment"
              class="c-choice-cards--spacious"
              legend="Payment method"
              name="payment"
              :options="paymentOptions"
              hide-legend
            />
          </CheckoutStep>
        </div>

        <aside class="c-cart-page__summary">
          <OrderSummary :items="cartItems" :delivery="deliveryCost" />
        </aside>
      </form>
    </div>
  </main>
</template>
