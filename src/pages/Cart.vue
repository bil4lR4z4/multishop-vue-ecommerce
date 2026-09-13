<template>
    <div class="container-fluid bg-secondary-subtle py-4">
        <BreadcrumbVue title="Cart" />
        <div class="container-lg">
            <div class="row">
                <div class="col-lg-8">
                    <div class="table-responsive">
                        <table class="table table-hover">
                            <thead class="table-dark">
                                <tr>
                                    <th>Products</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                    <th>Remove</th>
                                </tr>
                            </thead>
                            <tbody class="align-middle">
                                <tr v-for="item in cart" :key="item.id">
                                    <td>
                                        <div class="d-flex align-items-center gap-3 ">
                                            <img :src="item.image" class="img-fluid" width="50">
                                            <p class="fw-bold">{{ item.title }}</p>
                                        </div>
                                    </td>

                                    <td>{{ item.discount }}</td>

                                    <td>
                                        <div class="input-group mb-3" style="width:150px">
                                            <button class="btn btn-warning rounded-0" @click="decreaseQty(item)">
                                                <i class="fa fa-minus"></i>
                                            </button>

                                            <input type="text" class="form-control text-center" :value="item.qty" readonly>

                                            <button class="btn btn-warning rounded-0" @click="increaseQty(item)">
                                                <i class="fa fa-plus"></i>
                                            </button>
                                        </div>
                                    </td>

                                    <td>$ {{ item.qty * parseInt(item.discount.replace('$','')) }}</td>

                                    <td>
                                        <button class="btn btn-danger rounded-0" @click="removeItem(item.id)">
                                            <i class="fa fa-times"></i>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="col-lg-4">
                    
                    <div class="input-group mb-3">
                        <input 
                            type="text" 
                            v-model="couponCode"
                            class="form-control form-control-lg rounded-0 shadow-none" 
                            placeholder="Coupon Code">

                        <button 
                            class="btn btn-warning rounded-0" 
                            type="button"
                            @click="applyCoupon">
                            Apply Coupon
                        </button>
                    </div>
                    <p class="text-danger mt-2">{{ errorMsg }}</p>

                    <h5 class="text-uppercase mb-3">Cart Summary</h5>
                    <div class="card border-0 rounded-0 mb-5">
                        <div class="card-body p-4">
                            <div class="border-bottom pb-2">
                                <div class="d-flex justify-content-between mb-3">
                                    <h6>Subtotal</h6>
                                    <h6>$ {{ subtotal }}</h6>
                                </div>

                                <div class="d-flex justify-content-between">
                                    <h6>Shipping</h6>
                                    <h6>$ {{ shipping }}</h6>
                                </div>
                                <div class="d-flex justify-content-between mt-2" v-if="appliedDiscount">
                                    <h6>Discount ({{ appliedDiscount }}%)</h6>
                                    <h6>- $ {{ discountAmount }}</h6>
                                </div>
                            </div>
                            <div class="pt-2">
                                <div class="d-flex justify-content-between mt-2">
                                    <h5>Total</h5>
                                    <h5>$ {{ total }}</h5>
                                </div>
                                <router-link to="/checkout" class="btn btn-warning fw-bold my-3 py-3 w-100 rounded-0">Proceed To Checkout</router-link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
    import { ref, onMounted } from 'vue'
    import BreadcrumbVue from "../components/Breadcrumb.vue"

    const cart = ref([])

    onMounted(() => {
        cart.value = JSON.parse(localStorage.getItem('cart')) || []
    })

    const updateCart = () => {
        localStorage.setItem('cart', JSON.stringify(cart.value))
        window.dispatchEvent(new Event('cart-updated'))
    }

    const increaseQty = (item) => {
        item.qty++
        updateCart()
    }

    const decreaseQty = (item) => {
        if (item.qty > 1) {
            item.qty--
            updateCart()
        }
    }

    const removeItem = (id) => {
        cart.value = cart.value.filter(item => item.id !== id)
        updateCart()
    }

    const coupons = [
        { code: 'SAVE10', discount: 10 },
        { code: 'SAVE20', discount: 20 },
        { code: 'NEWUSER', discount: 15 },
        { code: 'SALE30', discount: 30 },
        { code: 'FLAT5', discount: 5 }
    ]
    const couponCode = ref('')
    const appliedDiscount = ref(0)
    const errorMsg = ref('')

    const applyCoupon = () => {
        const found = coupons.find(c => c.code === couponCode.value.trim().toUpperCase())

        if (found) {
            appliedDiscount.value = found.discount
            errorMsg.value = ''
        } else {
            appliedDiscount.value = 0
            errorMsg.value = 'Invalid Coupon ❌'
        }
    }

    import { computed } from 'vue'

    const subtotal = computed(() => {
        return cart.value.reduce((total, item) => {
            let price = parseInt(item.discount.replace('$',''))
            return total + (price * item.qty)
        }, 0)
    })

    const shipping = 10

    const discountAmount = computed(() => {
        return (subtotal.value * appliedDiscount.value) / 100
    })

    const total = computed(() => {
        return subtotal.value + shipping - discountAmount.value
    })
</script>
