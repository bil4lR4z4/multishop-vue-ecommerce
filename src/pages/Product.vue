<template>
<div class="container-fluid bg-secondary-subtle py-4">
    <BreadcrumbVue title="Shop Detail" />
    <div class="container-lg">
        <div class="row g-4 mb-4">
            <div class="col-lg-5">
                <div id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel">
                    <div class="carousel-inner">
                        <div class="carousel-inner">
                            <div 
                                class="carousel-item" 
                                :class="{ active: index === 0 }"
                                v-for="(img, index) in images" 
                                :key="index"
                            >
                                <img :src="img" class="d-block w-100" alt="">
                            </div>
                        </div>
                    </div>
                    <button class="carousel-control-prev" data-bs-theme="dark" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" data-bs-theme="dark" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                </div>
            </div>

            <div class="col-lg-7">
                <div class="card border-0 rounded-0 h-100">
                    <div class="card-body p-4">
                        <h3>Product Name Goes Here</h3>
                        <div class="d-flex mb-3">
                            <div class="text-warning me-2">
                                <small class="fas fa-star"></small>
                                <small class="fas fa-star"></small>
                                <small class="fas fa-star"></small>
                                <small class="fas fa-star-half-alt"></small>
                                <small class="far fa-star"></small>
                            </div>
                            <small class="pt-1">(99 Reviews)</small>
                        </div>
                        <h3 class="fw-semibold mb-4">$150.00</h3>
                        <p class="mb-4">Volup erat ipsum diam elitr rebum et dolor. Est nonumy elitr erat diam stet sit
                        clita ea. Sanc ipsum et, labore clita lorem magna duo dolor no sea
                        Nonumy</p>
                        <div class="d-flex mb-3">
                            <strong class="text-dark me-3">Sizes:</strong>
                            <form class="d-flex gap-3 flex-wrap align-items-center">
        
                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="size" id="size-1">
                                    <label class="form-check-label" for="size-1">XS</label>
                                </div>

                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="size" id="size-2">
                                    <label class="form-check-label" for="size-2">S</label>
                                </div>

                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="size" id="size-3">
                                    <label class="form-check-label" for="size-3">M</label>
                                </div>

                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="size" id="size-4">
                                    <label class="form-check-label" for="size-4">L</label>
                                </div>

                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="size" id="size-5">
                                    <label class="form-check-label" for="size-5">XL</label>
                                </div>

                            </form>
                        </div>
                        <div class="d-flex mb-4">
                            <strong class="text-dark me-3">Colors:</strong>
                            <form class="d-flex gap-3 flex-wrap align-items-center">

                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="color" id="color-1">
                                    <label class="form-check-label" for="color-1">Black</label>
                                </div>

                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="color" id="color-2">
                                    <label class="form-check-label" for="color-2">White</label>
                                </div>

                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="color" id="color-3">
                                    <label class="form-check-label" for="color-3">Red</label>
                                </div>

                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="color" id="color-4">
                                    <label class="form-check-label" for="color-4">Blue</label>
                                </div>

                                <div class="form-check form-check-inline">
                                    <input class="form-check-input" type="radio" name="color" id="color-5">
                                    <label class="form-check-label" for="color-5">Green</label>
                                </div>

                            </form>
                        </div>

                        <div class="d-flex align-items-center mb-4 pt-2">
                           <div class="input-group quantity me-3" style="width: 130px;">
    
                            <button class="btn btn-warning btn-minus rounded-0" @click="decrease">
                                <i class="fa fa-minus"></i>
                            </button>
                            
                            <input 
                                type="text" 
                                class="form-control bg-light border-0 text-center input-qty" 
                                :value="qty"
                                readonly
                            >
                            
                            <button class="btn btn-warning rounded-0 btn-plus" @click="increase">
                                <i class="fa fa-plus"></i>
                            </button>
                            
                        </div>
                            <button class="btn btn-warning rounded-0 px-3"><i class="fa fa-shopping-cart mr-1"></i> Add To
                                Cart</button>
                        </div>

                        <div class="d-flex pt-2">
                            <strong class="text-dark mr-2">Share on:</strong>
                            <div class="d-inline-flex">
                                <a class="text-dark px-2" href="">
                                    <i class="fab fa-facebook-f"></i>
                                </a>
                                <a class="text-dark px-2" href="">
                                    <i class="fab fa-twitter"></i>
                                </a>
                                <a class="text-dark px-2" href="">
                                    <i class="fab fa-linkedin-in"></i>
                                </a>
                                <a class="text-dark px-2" href="">
                                    <i class="fab fa-pinterest"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row row-cols-1 mb-5">
            <div>
                <div class="card border-0 rounded-0">
                    <div class="card-body p-4">
                        <h5 class="fw-semibold m-0">Description</h5>
                        <p class="m-0">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
                    </div>
                </div>
            </div>
        </div>

        <h2 class="text-uppercase mb-4 fw-bold">You May Also Like</h2>
        <div class="row row-cols-1 mb-5">

            <Swiper
                :modules="[Autoplay]"
                :slides-per-view="4"
                :space-between="20"
                :loop="true"
                :autoplay="{ delay: 2000 }"
                :breakpoints="{
                    0: {
                        slidesPerView: 1
                    },
                    576: {
                        slidesPerView: 2
                    },
                    768: {
                        slidesPerView: 3
                    },
                    992: {
                        slidesPerView: 4
                    }
                }"
            >
                <SwiperSlide v-for="n in 7" :key="n">
                    <ProductCard :limit="1" />
                </SwiperSlide>
            </Swiper>
        </div>
    </div>
</div>
</template>
<script setup>
    import ProductCard from "../components/ProductCard.vue"
    import BreadcrumbVue from "../components/Breadcrumb.vue"
    import { Swiper, SwiperSlide } from 'swiper/vue'
    import 'swiper/css'
    import 'swiper/css/navigation'
    import 'swiper/css/pagination'

    // modules
    import { Navigation, Pagination, Autoplay } from 'swiper/modules'

    import product1 from '../assets/images/products/product-1.jpg'
    import product2 from '../assets/images/products/product-2.jpg'
    import product3 from '../assets/images/products/product-3.jpg'
    const images = [product1, product2, product3]


    import { ref } from 'vue'

    const qty = ref(1)

    const increase = () => {
        qty.value++
    }

    const decrease = () => {
        if(qty.value > 1){
            qty.value--
        }
    }
</script>
