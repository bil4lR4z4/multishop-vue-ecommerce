<template>
    <div class="" v-for="(category , index) in categories" :key="index">
        <a href="" class="text-decoration-none">
            <div class="card mb-3 rounded-0 border-0">
                <div class="row g-0">
                    <div class="col-4">
                        <img :src="category.image" class="img-fluid rounded-start" alt="...">
                    </div>
                    <div class="col-8">
                        <div class="card-body">
                            <h5 class="card-title">{{category.title}}</h5>
                            <p class="card-text">
                                <small class="text-body-secondary">{{category.totalProducts}} products</small>
                            </p>
                        </div>
                    </div>
                </div>  
            </div>
        </a>
    </div>
</template>
<script setup>
import cat1 from '../assets/images/category/cat-1.jpg'
import cat2 from '../assets/images/category/cat-2.jpg'
import cat3 from '../assets/images/category/cat-3.jpg'
import cat4 from '../assets/images/category/cat-4.jpg'


const categories = [
    {
        'image' : cat1,
        'title' : 'Clothes',
        'totalProducts' : '75'
    },
    {
        'image' : cat2,
        'title' : 'Electronics',
        'totalProducts' : '60'
    },
    {
        'image' : cat3,
        'title' : 'Shoes',
        'totalProducts' : '124'
    },
    {
        'image' : cat4,
        'title' : 'Accessories',
        'totalProducts' : '60'
    },
    {
        'image' : cat2,
        'title' : 'Electronics',
        'totalProducts' : '60'
    },
    {
        'image' : cat4,
        'title' : 'Accessories',
        'totalProducts' : '60'
    },
    {
        'image' : cat3,
        'title' : 'Shoes',
        'totalProducts' : '124'
    },
    {
        'image' : cat1,
        'title' : 'Clothes',
        'totalProducts' : '75'
    },
    {
        'image' : cat4,
        'title' : 'Accessories',
        'totalProducts' : '60'
    },
    {
        'image' : cat2,
        'title' : 'Electronics',
        'totalProducts' : '60'
    },
    {
        'image' : cat1,
        'title' : 'Clothes',
        'totalProducts' : '75'
    },
    {
        'image' : cat3,
        'title' : 'Shoes',
        'totalProducts' : '124'
    },

]
</script>
<style scoped>
a:hover .col-md-8{
    background-color: #ffc107;
}
a:hover img{
    transform: scale(1.1);
    transition: all 0.3s ease-in-out;
    rotate: 5deg;
}
a .col-md-4{
    overflow: hidden;
}
</style>