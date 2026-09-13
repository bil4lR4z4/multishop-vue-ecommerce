<template>
    <div class="container-fluid bg-secondary-subtle py-4">
        <Breadcrumb title="Shop List" />

        <div class="container-lg mb-5">
            <div class="row">
                <div class="col-lg-3 col-md-4 col-sm-12">
                    <h5 class="text-uppercase mb-3">Filter by price</h5>
                    <div class="card border-0 rounded-0 mb-4">
                        <div class="card-body p-4">
                            <form>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="price-all" checked>
                                        <label class="form-check-label ms-2" for="price-all">All Price</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">1000</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="price-1">
                                        <label class="form-check-label ms-2" for="price-1">$0 - $100</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">150</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="price-2">
                                        <label class="form-check-label ms-2" for="price-2">$100 - $200</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">295</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="price-3">
                                        <label class="form-check-label ms-2" for="price-3">$200 - $300</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">246</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="price-4">
                                        <label class="form-check-label ms-2" for="price-4">$300 - $400</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">145</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="price-5">
                                        <label class="form-check-label ms-2" for="price-5">$400 - $500</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">168</span>
                                </div>

                            </form>
                        </div>
                    </div>
                    <h5 class="text-uppercase mb-3">Filter by color</h5>
                    <div class="card border-0 rounded-0 mb-4">
                        <div class="card-body p-4">
                            <form>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="color-all" checked>
                                        <label class="form-check-label ms-2" for="color-all">All Color</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">1000</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="color-1">
                                        <label class="form-check-label ms-2" for="color-1">Black</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">150</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="color-2">
                                        <label class="form-check-label ms-2" for="color-2">White</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">295</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="color-3">
                                        <label class="form-check-label ms-2" for="color-3">Red</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">246</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="color-4">
                                        <label class="form-check-label ms-2" for="color-4">Blue</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">145</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="color-5">
                                        <label class="form-check-label ms-2" for="color-5">Green</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">168</span>
                                </div>

                            </form>
                        </div>
                    </div>
                    <h5 class="text-uppercase mb-3">Filter by size</h5>
                    <div class="card border-0 rounded-0 mb-4">
                        <div class="card-body p-4">
                            <form>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="size-all" checked>
                                        <label class="form-check-label ms-2" for="size-all">All Size</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">1000</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="size-1">
                                        <label class="form-check-label ms-2" for="size-1">XS</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">150</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="size-2">
                                        <label class="form-check-label ms-2" for="size-2">S</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">295</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="size-3">
                                        <label class="form-check-label ms-2" for="size-3">M</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">246</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between mb-3">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="size-4">
                                        <label class="form-check-label ms-2" for="size-4">L</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">145</span>
                                </div>

                                <div class="form-check d-flex align-items-center justify-content-between">
                                    <div>
                                        <input class="form-check-input rounded-0" type="checkbox" id="size-5">
                                        <label class="form-check-label ms-2" for="size-5">XL</label>
                                    </div>
                                    <span class="badge border text-dark fw-normal rounded-0">168</span>
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
                <div class="col-lg-9 col-md-8 col-sm-12">
                    <div class="w-100 d-flex align-items-center justify-content-end gap-2 mb-4">
                        <div class="dropdown">
                            <a class="btn btn-light rounded-0 dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Sorting
                            </a>

                            <ul class="dropdown-menu dropdown-menu-end rounded-0 mt-2">
                                <li><a class="dropdown-item" href="#">Latest</a></li>
                                <li><a class="dropdown-item" href="#">Popularity</a></li>
                                <li><a class="dropdown-item" href="#">Best Rating</a></li>
                            </ul>
                        </div>
                        <div class="dropdown">
                            <a class="btn btn-light rounded-0 dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Showing
                            </a>

                            <ul class="dropdown-menu dropdown-menu-end rounded-0 mt-2">
                                <li><a class="dropdown-item" href="#">10</a></li>
                                <li><a class="dropdown-item" href="#">20</a></li>
                                <li><a class="dropdown-item" href="#">30</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="row row-cols-lg-3 row-cols-md-2 row-cols-1 row-gap-4">
                        <ProductCard :limit="9" />
                    </div>
                    <div class="w-100 d-flex align-items-center justify-content-center mt-4">
                        <nav aria-label="...">
                            <ul class="pagination">
                                <li class="page-item"><a href="#" class="page-link rounded-0">Previous</a></li>
                                <li class="page-item"><a class="page-link" href="#">1</a></li>
                                <li class="page-item active">
                                <a class="page-link" href="#" aria-current="page">2</a>
                                </li>
                                <li class="page-item"><a class="page-link" href="#">3</a></li>
                                <li class="page-item"><a class="page-link rounded-0" href="#">Next</a></li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
    import Breadcrumb from "../components/Breadcrumb.vue"
    import ProductCard from "../components/ProductCard.vue"

</script>
