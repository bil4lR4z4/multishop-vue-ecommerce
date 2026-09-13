<template>
    <div class="card text-bg-dark border-0 rounded-0 text-center h-100">
        <img :src="imgSrc" class="card-img rounded-0 object-fit-cover h-100" alt="...">
        <div class="card-img-overlay d-flex flex-column justify-content-center align-items-center">
             <p class="card-text fs-5 fw-semibold text-uppercase">{{discount}}</p>
            
            <h3 class="card-title fw-bold mb-4">{{title}}</h3>
           <a href="" class="btn btn-warning btn-lg rounded-0">Shop Now</a>
        </div>
    </div>
</template>

<script setup>
defineProps({
  title: String,
  discount: String,
  imgSrc: String
})
</script>

<style scoped>
.card{
    overflow: hidden;
}
 .card:hover img{
    transform: scale(1.2);
    transition: all 0.3s ease-in-out;
    rotate: 3deg;
}
</style>