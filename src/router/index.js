import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import Contact from '../pages/Contact.vue'
import Cart from '../pages/Cart.vue'
import Product from '../pages/Product.vue'
import Shop from '../pages/Shop.vue'
import Checkout from '../pages/Checkout.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/cart', name: 'Cart', component: Cart },
  { path: '/product', name: 'Product', component: Product },
  { path: '/shop', name: 'Shop', component: Shop },
  { path: '/checkout', name: 'Checkout', component: Checkout },
]

export default createRouter({
  history: createWebHistory(),
  routes
})