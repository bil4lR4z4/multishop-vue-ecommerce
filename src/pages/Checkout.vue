<template>
    <div class="container-fluid bg-secondary-subtle py-4">
        <BreadcrumbVue title="Checkout" />
        <div class="container-lg">
            <form action="">
                <div class="row g-4">
                    <div class="col-lg-8">
                        <h5 class="text-uppercase mb-3">Billing Address</h5>
                        <div class="card border-0 rounded-0">
                            <div class="card-body p-4">
                                <div class="row row-cols-lg-2 row-cols-1 row-cols-sm-2 row-gap-3">
                                    <div class="">
                                        <label for="first_name" class="form-label">First Name</label>
                                        <input type="text" class="form-control shadow-none rounded-0" id="first_name" placeholder="First Name">
                                    </div>
                                    <div class="">
                                        <label for="last_name" class="form-label">Last Name</label>
                                        <input type="text" class="form-control shadow-none rounded-0" id="last_name" placeholder="Last Name">
                                    </div>
                                    <div class="">
                                        <label for="email" class="form-label">Email</label>
                                        <input type="email" class="form-control shadow-none rounded-0" id="email" placeholder="Email">
                                    </div>
                                    <div class="">
                                        <label for="phone" class="form-label">Phone</label>
                                        <input type="text" class="form-control shadow-none rounded-0" id="phone" placeholder="Phone">
                                    </div>
                                    <div class="">
                                        <label for="address-1" class="form-label">Address Line 1</label>
                                        <input type="text" class="form-control shadow-none rounded-0" id="address=1" placeholder="123 Main Street">
                                    </div>
                                    <div class="">
                                        <label for="address-2" class="form-label">Address Line 2</label>
                                        <input type="text" class="form-control shadow-none rounded-0" id="address-2" placeholder="Apartment, studio, or floor">
                                    </div>
                                    <div class="">
                                        <label for="country" class="form-label">Country</label>
                                        <select class="form-select shadow-none rounded-0" aria-label="Select country">
                                            <option selected disabled>Select Country</option>
                                            <option value="pk">Pakistan</option>
                                            <option value="in">India</option>
                                            <option value="bd">Bangladesh</option>
                                            <option value="us">United States</option>
                                            <option value="uk">United Kingdom</option>
                                            <option value="ca">Canada</option>
                                            <option value="au">Australia</option>
                                            <option value="ae">United Arab Emirates</option>
                                            <option value="sa">Saudi Arabia</option>
                                            <option value="tr">Turkey</option>
                                        </select>
                                    </div>
                                    <div class="">
                                        <label for="city" class="form-label">City</label>
                                        <input type="text" class="form-control shadow-none rounded-0" id="city" placeholder="City">
                                    </div>
                                    <div class="">
                                        <label for="state" class="form-label">State</label>
                                        <input type="text" class="form-control shadow-none rounded-0" id="state" placeholder="State">
                                    </div>
                                    <div class="">
                                        <label for="zip" class="form-label">Zip</label>
                                        <input type="text" class="form-control shadow-none rounded-0" id="zip" placeholder="Zip">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-4">
                        <h5 class="text-uppercase mb-3">Order Total</h5>
                        <div class="card border-0 rounded-0 mb-4">
                            <div class="card-body p-4">
                                <div class="border-bottom pt-3 pb-2">
                                    <h6 class="mb-3">Products</h6>
                                    <div class="d-flex justify-content-between">
                                        <p>Product Name 1</p>
                                        <p>$150</p>
                                    </div>
                                    <div class="d-flex justify-content-between">
                                        <p>Product Name 2</p>
                                        <p>$150</p>
                                    </div>
                                    <div class="d-flex justify-content-between">
                                        <p>Product Name 3</p>
                                        <p>$150</p>
                                    </div>
                                </div>
                                <div class="border-bottom pt-3 pb-2">
                                    <div class="d-flex justify-content-between mb-3">
                                        <h6>Subtotal</h6>
                                        <h6>$150</h6>
                                    </div>
                                    <div class="d-flex justify-content-between">
                                        <h6 class="font-weight-medium">Shipping</h6>
                                        <h6 class="font-weight-medium">$10</h6>
                                    </div>
                                </div>
                                <div class="pt-2">
                                    <div class="d-flex justify-content-between mt-2">
                                        <h5>Total</h5>
                                        <h5>$160</h5>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <h5 class="text-uppercase mb-3">Payment</h5>
                        <div class="card border-0 rounded-0 mb-4">
                            <div class="card-body p-4">
                                <div class="form-check mb-3">
                                    <input class="form-check-input" type="radio" name="payment" id="paypal">
                                    <label class="form-check-label" for="paypal">
                                        Paypal
                                    </label>
                                </div>

                                <div class="form-check mb-3">
                                    <input class="form-check-input" type="radio" name="payment" id="directcheck">
                                    <label class="form-check-label" for="directcheck">
                                        Direct Check
                                    </label>
                                </div>

                                <div class="form-check mb-4">
                                    <input class="form-check-input" type="radio" name="payment" id="banktransfer">
                                    <label class="form-check-label" for="banktransfer">
                                        Bank Transfer
                                    </label>
                                </div>

                                <button class="btn btn-warning w-100 py-2 rounded-0" type="submit">Place Order</button>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    </div>
</template>