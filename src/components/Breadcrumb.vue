<template>
    <div class="container-lg">
        <div class="row py-4">
            <div class="col-12">
                <nav class="breadcrumb bg-light p-3">
                    <a class="breadcrumb-item text-decoration-none text-dark" href="#">Home</a>
                    <a class="breadcrumb-item text-decoration-none text-dark" href="#">Shop</a>
                    <span class="breadcrumb-item active">{{ title }}</span>
                </nav>
            </div>
        </div>
    </div>
</template>
<script setup>
defineProps({
  title: String
})
</script>
