<template>
    <div class="" v-for="product in limitedProducts" :key="product.id">
        <div class="card border-0 rounded-0 h-100">
            <div class="position-relative">
                <img :src="product.image" class="card-img-top">
                <div class="card-img-overlay rounded-0 bg-light bg-opacity-50">
                    <div class="align-items-center d-flex justify-content-center h-100">
                        <div class="d-flex justify-content-center gap-2">
                            <button class="btn btn-outline-dark rounded-0 icon" @click="addToCart(product)"><i class="fa fa-shopping-cart"></i></button>
                            <a class="btn btn-outline-dark rounded-0 icon"><i class="far fa-heart"></i></a>
                            <router-link to="/product" class="btn btn-outline-dark rounded-0 icon"><i class="fa fa-eye"></i></router-link>
                        </div>
                    </div>
                    
                </div>
            </div>
            <div class="card-body text-center py-4">
                <a class="h6 text-decoration-none text-truncate d-block" href="#">
                    {{ product.title }}
                </a>
                <div class="d-flex align-items-center justify-content-center mt-2">
                    <h5 class="mb-0">{{ product.discount }}</h5>
                    <h6 class="text-muted ms-2 mb-0">
                        <del>{{ product.price }}</del>
                    </h6>
                </div>
                <div class="d-flex align-items-center justify-content-center mt-2">
                    <small 
                        v-for="star in getStars(product.totalReviews)" 
                        :key="star"
                        class="fa fa-star text-warning me-1">
                    </small>
                    <small 
                        v-for="star in (5 - getStars(product.totalReviews))" 
                        :key="'empty'+star"
                        class="fa fa-star text-secondary me-1">
                    </small>

                    <small>({{ product.totalReviews }})</small>
                </div>

            </div>
        </div>
    </div>
</template>

<script>
import product1 from '../assets/images/products/product-1.jpg'
import product2 from '../assets/images/products/product-2.jpg'
import product3 from '../assets/images/products/product-3.jpg'
import product4 from '../assets/images/products/product-4.jpg'
import product5 from '../assets/images/products/product-5.jpg'
import product6 from '../assets/images/products/product-6.jpg'
import product7 from '../assets/images/products/product-7.jpg'
import product8 from '../assets/images/products/product-8.jpg'
import product9 from '../assets/images/products/product-9.jpg'

export default {
    props: {
        limit: {
            type: Number,
            default: null
        }
    },

    data() {
        return {
            products: [
                { id: 1, image: product1, title: 'Camera', price: '$150', discount: '$120', totalReviews: 75 },
                { id: 2, image: product2, title: 'Men Shirt', price: '$80', discount: '$65', totalReviews: 60 },
                { id: 3, image: product3, title: 'Lamp', price: '$45', discount: '$35', totalReviews: 124 },
                { id: 4, image: product4, title: 'Shoes', price: '$120', discount: '$95', totalReviews: 60 },
                { id: 5, image: product5, title: 'Drone Camera', price: '$300', discount: '$250', totalReviews: 88 },
                { id: 6, image: product6, title: 'Watch', price: '$200', discount: '$170', totalReviews: 90 },
                { id: 7, image: product7, title: 'Women Shirt', price: '$70', discount: '$55', totalReviews: 45 },
                { id: 8, image: product8, title: 'Face Cream', price: '$35', discount: '$25', totalReviews: 50 },
                { id: 9, image: product9, title: 'Chair', price: '$90', discount: '$70', totalReviews: 40 },
                { id: 10, image: product4, title: 'Sports Shoes', price: '$130', discount: '$100', totalReviews: 65 },
                { id: 11, image: product9, title: 'Office Chair', price: '$150', discount: '$120', totalReviews: 55 },
                { id: 12, image: product6, title: 'Luxury Watch', price: '$250', discount: '$210', totalReviews: 70 }
            ]
        }
    },

    computed: {
        limitedProducts() {
            return this.limit 
                ? this.products.slice(0, this.limit) 
                : this.products
        }
    },

    methods: {
        getStars(reviews) {
            if (reviews >= 100) return 5
            if (reviews >= 80) return 4
            if (reviews >= 60) return 3
            if (reviews >= 40) return 2
            return 1
        },

        addToCart(product) {
            let cart = JSON.parse(localStorage.getItem('cart')) || []

            let existing = cart.find(item => item.id === product.id)

            if (existing) {
                existing.qty += 1
            } else {
                cart.push({
                    ...product,
                    qty: 1
                })
            }

            localStorage.setItem('cart', JSON.stringify(cart))

            alert("Added to cart ✅")
            window.dispatchEvent(new Event('cart-updated'))
        }
    }
}
</script>

<style scoped>
    .card-img-overlay{
        opacity: 0;
        transition: 0.3s ease;
    }

    .card:hover .card-img-overlay{
        opacity: 1;
    }

    .icon{
        opacity: 0;
        transform: translateY(40px);
        transition: all 0.4s ease;
    }

    .card:hover .icon{
        opacity: 1;
        transform: translateY(0); 
    }

    .card:hover .icon:nth-child(1){
        transition-delay: 0.04s;
    }
    .card:hover .icon:nth-child(2){
        transition-delay: 0.03s;
    }
    .card:hover .icon:nth-child(3){
        transition-delay: 0.02s;
    }
    .card:hover .icon:nth-child(4){
        transition-delay: 0.1s;
    }
    .btn-outline-dark:hover{
        color: #ffc720;
    }
</style>