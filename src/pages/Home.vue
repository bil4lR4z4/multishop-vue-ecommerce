<template>
  <div class="container-fluid bg-light py-5">
    <div class="container-lg">
      <div class="row g-4">
        <div class="col-lg-8">
          <Carousel />
        </div>
        
        <div class="col-lg-4 d-flex flex-column gap-4">
          <div style="height:200px">
          <OfferCard 
            title="Special Offer" 
            discount="save 20%" 
            :imgSrc="categoryImg1" 
          />
          </div>
          <div style="height:200px">
          <OfferCard 
            title="Special Offer" 
            discount="save 50%" 
            :imgSrc="categoryImg2" 
          />
          </div>
        </div>
      </div>

      <div class="row row-cols-lg-4 row-cols-md-2 row-cols-1 row-gap-4 my-5">
        <div class="">
          <div class="card border-0 rounded-0">
            <div class="card-body p-4 d-flex align-items-center gap-3">
              <i class="fa fa-check text-warning fa-3x fw-bold"></i>
              <h5 class="font-weight-semi-bold m-0">Quality Product</h5>
            </div>
          </div>
        </div>

        <div class="">
          <div class="card border-0 rounded-0">
            <div class="card-body p-4 d-flex align-items-center gap-3">
              <i class="fa fa-shipping-fast text-warning fw-bold fa-3x"></i>
              <h5 class="font-weight-semi-bold m-0">Quality Product</h5>
            </div>
          </div>
        </div>

        <div class="">
          <div class="card border-0 rounded-0">
            <div class="card-body p-4 d-flex align-items-center gap-3">
              <i class="fa fa-exchange-alt text-warning fw-bold fa-3x"></i>
              <h5 class="font-weight-semi-bold m-0">Quality Product</h5>
            </div>
          </div>
        </div>

        <div class="">
          <div class="card border-0 rounded-0">
            <div class="card-body p-4 d-flex align-items-center gap-3">
              <i class="fa fa-phone-volume text-warning fw-bold fa-3x"></i>
              <h5 class="font-weight-semi-bold m-0">Quality Product</h5>
            </div>
          </div>
        </div>

      </div>

      <h2 class="text-uppercase fw-bold mb-3">Categories</h2>
      <div class="row row-cols-lg-4 row-cols-md-3 row-cols-sm-2 row-cols-1 row-gap-4 mb-5">
        <CategoryCard />
      </div>
      <h2 class="text-uppercase fw-bold mb-3">Featured Products</h2>
      <div class="row row-cols-lg-4 row-cols-md-3 row-cols-sm-2 row-cols-1 row-gap-4 mb-5">
        <ProductCard limit="8"/>
      </div>
      <div class="row row-cols-2lg-2 row-cols-md-2 row-cols-1 row-gap-4 mb-5">
        <div style="height:300px">
          <OfferCard 
            title="Special Offer" 
            discount="save 20%" 
            :imgSrc="categoryImg1" 
          />
        </div>
        <div style="height:300px">
          <OfferCard 
            title="Special Offer" 
            discount="save 50%" 
            :imgSrc="categoryImg2" 
          />
        </div>
      </div>
      <h2 class="text-uppercase fw-bold mb-3">Recent Products</h2>
      <div class="row row-cols-lg-4 row-cols-md-3 row-cols-sm-2 row-cols-1 row-gap-4">
        <ProductCard limit="8"/>
      </div>
    </div>
  </div>
</template>
<script setup>
  import Carousel from '../components/Carousel.vue'
  import OfferCard from '../components/OfferCard.vue'
  import ProductCard from '../components/ProductCard.vue'

  import categoryImg1 from '../assets/images/offer/offer-1.jpg'
  import categoryImg2 from '../assets/images/offer/offer-2.jpg'

  import CategoryCard from '../components/CategoryCard.vue'

</script>
