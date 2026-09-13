<template>
  <button 
    v-show="showBtn" 
    @click="scrollTop"
    class="btn btn-warning rounded-0 scroll-btn fa-beat-fade"
  >
    <i class="fa-solid fa-angles-up"></i>
  </button>
</template>

<script setup>
  import { ref, onMounted, onUnmounted } from 'vue'

  const showBtn = ref(false)

  const handleScroll = () => {
    showBtn.value = window.scrollY > 300
  }

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })
</script>

<style>
.scroll-btn {
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 999;
  width: 50px;
  height: 50px;
}
</style>