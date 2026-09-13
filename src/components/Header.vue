<template>
  <div class="container-fluid bg-secondary-subtle py-2">
    <div class="container d-flex justify-content-lg-between justify-content-md-center justify-content-center">
      <div class="d-lg-block d-md-none d-none">
        <ul class="nav">
          <li class="nav-item">
            <a class="nav-link text-dark" href="#">About</a>
          </li>
          <li class="nav-item">
            <a class="nav-link text-dark" href="#">Contact</a>
          </li>
          <li class="nav-item">
            <a class="nav-link text-dark" href="#">Help</a>
          </li>
          <li class="nav-item">
            <a class="nav-link text-dark" href="#">FAQs</a>
          </li>
        </ul>
      </div>
      <div class="d-flex justify-content-center fle-lg-row flex-md-row flex-column align-items-center gap-2">
        <div class="d-flex gap-2">
          <div class="dropdown">
            <a class="btn btn-light rounded-0 dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              My Accounts
            </a>

            <ul class="dropdown-menu dropdown-menu-end rounded-0 mt-2">
              <li><a class="dropdown-item" href="#">Sign In</a></li>
              <li><a class="dropdown-item" href="#">Sign Up</a></li>
            </ul>
          </div>

          <div class="dropdown">
            <a class="btn btn-light rounded-0 dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              USD
            </a>

            <ul class="dropdown-menu dropdown-menu-end rounded-0 mt-2">
              <li><a class="dropdown-item" href="#">EUR</a></li>
              <li><a class="dropdown-item" href="#">GBP</a></li>
              <li><a class="dropdown-item" href="#">CAD</a></li>
            </ul>
          </div>

          <div class="dropdown">
            <a class="btn btn-light rounded-0 dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              EN
            </a>

            <ul class="dropdown-menu dropdown-menu-end rounded-0 mt-2">
              <li><a class="dropdown-item" href="#">AR</a></li>
              <li><a class="dropdown-item" href="#">RU</a></li>
            </ul>
          </div>
        </div>
        <div class="d-lg-none d-md-block d-block">
          <a href="" class="btn text-dark">
            <i class="fa-solid fa-heart me-2"></i>
            <span class="badge border border-dark text-dark">0</span>
          </a>
          <router-link to="/cart" class="btn text-dark">
            <i class="fas fa-shopping-cart me-2"></i>
            <span class="badge border border-dark text-dark">{{ cartCount }}</span>
          </router-link>
        </div>
      </div>
    </div>
  </div>

  <div class="container py-3 d-none d-lg-block">
    <div class="row row-cols-3 align-items-center">
      <div class="">
          <router-link class="text-uppercase text-decoration-none" to="/">
            <span class="h1 text-warning bg-dark px-2 fw-bold">Multi</span>
            <span class="h1 text-bg-warning px-2 fw-bold">Shop</span>
          </router-link>
      </div>
      <div class="">
        <form class="d-flex" role="search">
          <div class="input-group">
            <input type="text" class="form-control shadow-none rounded-0" placeholder="Search for products">
            <span class="input-group-text rounded-0 bg-transparent" id="search"><i class="fa-solid fa-magnifying-glass text-warning"></i></span>
          </div>
        </form>
      </div>
      <div class="text-end">
        <p class="m-0">Customer Service</p>
        <h5 class="m-0">+012 345 6789</h5>
      </div>
    </div>
  </div>
  
  <div class="container-fluid bg-dark">
    <div class="container-lg container-md-fluid">
      <div class="row">
        <div class="col-lg-3 d-none d-lg-block">
          <div class="btn-group w-100">
            <button class="btn justify-content-between d-flex btn-warning btn-lg shadow-none rounded-0 p-3" type="button" data-bs-toggle="dropdown" aria-expanded="false">
              <h6 class="text-dark p-0"><i class="fa fa-bars mr-2"></i>Categories</h6>
              <i class="fa-solid fa-angle-down"></i>
            </button>
        
            <ul class="dropdown-menu w-100 rounded-0">
              <li><a class="dropdown-item" href="#">Shirts</a></li>
              <li><a class="dropdown-item" href="#">Jeans</a></li>
              <li><a class="dropdown-item" href="#">Swimwear</a></li>
              <li><a class="dropdown-item" href="#">Sportswear</a></li>
              <li><a class="dropdown-item" href="#">Jumpsuits</a></li>
              <li><a class="dropdown-item" href="#">Shoes</a></li>
              <li><a class="dropdown-item" href="#">Jackets</a></li>
            </ul>
            
          </div>

        </div>
        <div class="col-lg-9">
          <nav class="navbar bg-dark navbar-expand-lg p-0" data-bs-theme="dark">
            <div class="container-fluid">
              <router-link class="navbar-brand text-uppercase text-decoration-none d-block d-lg-none" to="/">
                <span class="h1 bg-light text-dark px-2 fw-bold">Multi</span>
                <span class="h1 text-bg-warning px-2 fw-bold">Shop</span>
              </router-link>
              <button class="navbar-toggler rounded-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
              </button>
              <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                  <li class="nav-item">
                    <router-link class="nav-link p-3" to="/" active-class="active">Home</router-link>
                  </li>
                  <li class="nav-item">
                    <router-link class="nav-link p-3" to="/shop" active-class="active">Shop</router-link>
                  </li>

                  <li class="nav-item">
                    <router-link class="nav-link p-3" to="/contact" active-class="active">Contact</router-link>
                  </li>
                  <li class="nav-item">
                    <a class="nav-link p-3" href="#">About</a>
                  </li>
                </ul>
                <div class="d-none d-lg-block">
                  <a href="" class="btn">
                    <i class="fa-solid fa-heart text-warning me-2"></i>
                    <span class="badge border">0</span>
                  </a>
                  <router-link to="/cart" class="btn">
                    <i class="fas fa-shopping-cart text-warning me-2"></i>
                    <span class="badge border">{{ cartCount }}</span>
                  </router-link>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  </div>

</template>
<script setup>
  import { ref, onMounted } from 'vue'

  const cartCount = ref(0)

  const loadCartCount = () => {
      let cart = JSON.parse(localStorage.getItem('cart')) || []
      cartCount.value = cart.reduce((total, item) => total + item.qty, 0)
  }

  onMounted(() => {
      loadCartCount()
      window.addEventListener('cart-updated', loadCartCount)
  })
</script>
<style scoped>
  .navbar-nav .active{
    color: #ffc107 !important
  }
</style>