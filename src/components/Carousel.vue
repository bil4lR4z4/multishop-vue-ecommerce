<template>
    <div id="carouselExampleCaptions" class="carousel slide carousel-fade h-100" data-bs-ride="carousel">
    
        <div class="carousel-indicators">
            <button
                v-for="(image, index) in images"
                :key="index"
                type="button"
                data-bs-target="#carouselExampleCaptions"
                :data-bs-slide-to="index"
                :class="['px-3 py-2',{ active: index === 0 }]"
                :aria-current="index === 0 ? 'true' : null"
                :aria-label="`Slide ${index + 1}`"
            ></button>
        </div>

        <div class="carousel-inner h-100">
            <div
                v-for="(image, index) in images"
                :key="index"
                :class="['carousel-item h-100', { active: index === 0 }]"
            >
                <div class="img-wrapper h-100">
                    <img :src="image.src" class="d-block w-100 h-100" :alt="image.alt">
                </div>
                <div class="carousel-caption d-none d-md-block">
                    <h1 class="display-4 fw-semibold">{{ image.title }}</h1>
                    <p>{{ image.desc }}</p>
                    <a href="" class="btn btn-outline-light btn-lg rounded-0 mb-5">Shop Now</a>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import img1 from '../assets/images/carousel/carousel-1.jpg'
import img2 from '../assets/images/carousel/carousel-2.jpg'
import img3 from '../assets/images/carousel/carousel-3.jpg'


const images = [
  {
    src: img1,
    alt: 'Slide 1',
    title: 'Men Fashion',
    desc: 'Lorem rebum magna amet lorem magna erat diam stet. Sadips duo stet amet amet ndiam elitr ipsum diam'
  },
  {
    src: img2,
    alt: 'Slide 2',
    title: 'Women Fashion',
    desc: 'Lorem rebum magna amet lorem magna erat diam stet. Sadips duo stet amet amet ndiam elitr ipsum diam'
  },
  {
    src: img3,
    alt: 'Slide 3',
    title: 'Kids Fashion',
    desc: 'Lorem rebum magna amet lorem magna erat diam stet. Sadips duo stet amet amet ndiam elitr ipsum diam',
  }
]
</script>

<style scoped>
.img-wrapper {
  position: relative;
}

.img-wrapper::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
}
</style>