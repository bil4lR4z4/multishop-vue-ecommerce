<template>
<div class="container-fluid bg-secondary-subtle py-5">
    <div class="container-lg">
        <div class="row mb-4">
            <div class="col-12">
                <nav class="breadcrumb m-0 bg-light p-3">
                    <router-link class="breadcrumb-item text-decoration-none text-dark" to="/">Home</router-link>
                    <span class="breadcrumb-item text-decoration-none active">Contact</span>
                </nav>
            </div>
        </div>
        <h2 class="text-uppercase mb-3 fw-bold">Contact Us</h2>

        <div class="row mb-5 g-4">
            <div class="col-lg-7">
                <div class="bg-light p-4">
                    <form action="" class="d-flex flex-column gap-3">
                        <input type="text" class="form-control form-control-lg rounded-0" id="name" placeholder="Your Name">
                        <input type="email" class="form-control form-control-lg rounded-0" id="email" placeholder="Your Email">
                        <input type="text" class="form-control form-control-lg rounded-0" id="subject" placeholder="Subject">
                        <textarea class="form-control form-control-lg rounded-0" id="message" rows="3" placeholder="Message"></textarea>
                        <div class="">
                            <button type="submit" class="btn btn-warning btn-lg rounded-0">Send Message</button>
                        </div>
                    </form>
                </div>
            </div>
            <div class="col-lg-5">
                <div class="bg-light p-4 mb-4">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d46862.02954988529!2d70.26280274427411!3d28.414152793542257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39375c713b45db39%3A0x28af23c1672a0170!2sRahim%20Yar%20Khan%2C%20Pakistan!5e1!3m2!1sen!2s!4v1773885381842!5m2!1sen!2s" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>

                <div class="bg-light p-4 mb-3">
                    <p class="mb-2"><i class="fa fa-map-marker-alt text-warning me-3"></i>123 Street, New York, USA</p>
                    <p class="mb-2"><i class="fa fa-envelope text-warning me-3"></i>info@example.com</p>
                    <p class="mb-2"><i class="fa fa-phone-alt text-warning me-3"></i>+012 345 67890</p>
                </div>
            </div>
        </div>
    </div>
</div>
</template>