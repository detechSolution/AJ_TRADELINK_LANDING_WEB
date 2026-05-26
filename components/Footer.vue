<script setup lang="ts">
import { categories } from "~/data/categories";

const config = useRuntimeConfig();

const whatsappHref = computed(() => {
  const text = encodeURIComponent(
    "Hello AJ Trade Link, I would like to inquire about your products."
  );
  return `https://wa.me/${config.public.whatsappNumber}?text=${text}`;
});

const socialLinks = computed(() => [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: "facebook",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: "instagram",
  },
  {
    label: "WhatsApp",
    href: whatsappHref.value,
    icon: "whatsapp",
  },
]);
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <section class="footer-about" aria-labelledby="footer-company">
        <h2 id="footer-company">AJ Trade Link</h2>
        <p>
          Healthcare and wellness marketing, distribution, and product
          representation support for professional partners across Nepal.
        </p>
      </section>

      <section aria-labelledby="footer-links">
        <h2 id="footer-links">Quick Links</h2>
        <ul>
          <li><NuxtLink to="/">Home</NuxtLink></li>
          <li><NuxtLink to="/about">About Us</NuxtLink></li>
          <li><NuxtLink to="/portfolio">Portfolio</NuxtLink></li>
          <li><NuxtLink to="/products">Our Products</NuxtLink></li>
          <li><NuxtLink to="/contact">Contact Us</NuxtLink></li>
          <li><NuxtLink to="/privacy-policy">Privacy Policy</NuxtLink></li>
          <li><NuxtLink to="/disclaimer">Product Disclaimer</NuxtLink></li>
        </ul>
      </section>

      <section aria-labelledby="footer-categories">
        <h2 id="footer-categories">Product Categories</h2>
        <ul>
          <li v-for="category in categories" :key="category.id">
            <NuxtLink :to="`/portfolio/${category.slug}`">{{
              category.name
            }}</NuxtLink>
          </li>
        </ul>
      </section>

      <section aria-labelledby="footer-contact">
        <h2 id="footer-contact">Contact Us</h2>
        <ul class="footer-contact-list">
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12Z" />
              <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            </svg>
            <span>{{ config.public.companyAddress }}</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.3 19.3 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6.5 6.5l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6A2 2 0 0 1 22 16.9Z"
              />
            </svg>
            <a :href="`tel:${config.public.contactPhoneHref}`">{{
              config.public.contactPhone
            }}</a>
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
              />
              <path d="m22 7-10 6L2 7" />
            </svg>
            <a :href="`mailto:${config.public.contactEmail}`">{{
              config.public.contactEmail
            }}</a>
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
              <path d="M12 7v5l3 2" />
            </svg>
            <span>
              <strong>Opening Time</strong>
              Sunday to Friday<br />
              Business hours: 10:30 am-5:30 pm
            </span>
          </li>
        </ul>
        <div class="footer-socials" aria-label="Social media links">
          <a
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.href"
            target="_blank"
            rel="noopener"
            :aria-label="social.label"
            class="footer-social-link"
          >
            <svg
              v-if="social.icon === 'facebook'"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M14 8.5h2.2V5.1c-.4-.1-1.7-.2-3.2-.2-3.1 0-5.2 1.9-5.2 5.4v3H4.5V17h3.3v7H12v-7h3.2l.5-3.7H12v-2.6c0-1.1.3-2.2 2-2.2Z"
              />
            </svg>
            <svg
              v-else-if="social.icon === 'instagram'"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M7.7 2h8.6A5.7 5.7 0 0 1 22 7.7v8.6a5.7 5.7 0 0 1-5.7 5.7H7.7A5.7 5.7 0 0 1 2 16.3V7.7A5.7 5.7 0 0 1 7.7 2Zm0 2A3.7 3.7 0 0 0 4 7.7v8.6A3.7 3.7 0 0 0 7.7 20h8.6a3.7 3.7 0 0 0 3.7-3.7V7.7A3.7 3.7 0 0 0 16.3 4H7.7Zm8.8 2.1a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8ZM12 7.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Zm0 2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z"
              />
            </svg>
            <svg v-else viewBox="0 0 28 28" aria-hidden="true">
              <path
                d="M23.8759 4.06939C21.4959 1.68839 18.3316 0.253548 14.9723 0.0320463C11.613 -0.189455 8.28774 0.817483 5.61565 2.86535C2.94357 4.91323 1.10682 7.86244 0.447451 11.1638C-0.21192 14.4652 0.351026 17.8937 2.03146 20.8109L0.0625 28.0004L7.42006 26.0712C9.45505 27.1794 11.7353 27.7601 14.0524 27.7602H14.0583C16.8029 27.7599 19.4859 26.946 21.768 25.4212C24.0502 23.8965 25.829 21.7294 26.8798 19.1939C27.9305 16.6583 28.206 13.8682 27.6713 11.1761C27.1367 8.48406 25.8159 6.01095 23.8759 4.06939ZM14.0583 25.4169H14.0538C11.988 25.417 9.96008 24.8617 8.1825 23.8091L7.7611 23.5593L3.3945 24.704L4.56014 20.448L4.28546 20.0117C2.92594 17.8454 2.32491 15.2886 2.57684 12.7434C2.82877 10.1982 3.91938 7.80894 5.67722 5.95113C7.43506 4.09332 9.76045 2.87235 12.2878 2.48017C14.8152 2.08799 17.4013 2.54684 19.6395 3.78457C21.8776 5.02231 23.641 6.96875 24.6524 9.3179C25.6638 11.6671 25.8659 14.2857 25.2268 16.7622C24.5877 19.2387 23.1438 21.4326 21.122 22.999C19.1001 24.5655 16.6151 25.4156 14.0575 25.4157L14.0583 25.4169Z"
              />
              <path
                d="M10.6291 7.98363C10.3723 7.41271 10.1019 7.40123 9.85771 7.39143C9.65779 7.38275 9.42903 7.38331 9.20083 7.38331C9.0271 7.3879 8.8562 7.42837 8.69887 7.5022C8.54154 7.57602 8.40119 7.68159 8.28663 7.81227C7.899 8.17929 7.59209 8.62305 7.38547 9.11526C7.17884 9.60747 7.07704 10.1373 7.08655 10.6711C7.08655 12.3578 8.31519 13.9877 8.48655 14.2164C8.65791 14.4452 10.8581 18.0169 14.3425 19.3908C17.2382 20.5327 17.8276 20.3056 18.4562 20.2485C19.0848 20.1913 20.4843 19.4194 20.7701 18.6189C21.056 17.8183 21.0557 17.1323 20.9701 16.989C20.8844 16.8456 20.6559 16.7605 20.3129 16.5889C19.9699 16.4172 18.2849 15.5879 17.9704 15.4736C17.656 15.3594 17.4275 15.3023 17.199 15.6455C16.9705 15.9888 16.3139 16.7602 16.1137 16.9895C15.9135 17.2189 15.7136 17.2471 15.3709 17.0758C14.3603 16.6729 13.4275 16.0972 12.6143 15.3745C11.8648 14.6818 11.2221 13.8819 10.7072 13.0007C10.5073 12.6579 10.6857 12.472 10.8579 12.3007C11.0119 12.1472 11.2006 11.9005 11.3722 11.7003C11.5129 11.5271 11.6282 11.3346 11.7147 11.1289C11.7603 11.0343 11.7817 10.9299 11.7768 10.825C11.7719 10.7201 11.7409 10.6182 11.6867 10.5283C11.6001 10.3566 10.9337 8.66151 10.6291 7.98363Z"
              />
            </svg>
          </a>
        </div>
      </section>
    </div>

    <div class="footer-bottom">
      <p>
        Copyright &copy; 2026 AJ Trade Link. All rights reserved. Developed by
        <a href="https://detech.com.np?utm_source=aj_trade_link" target="_blank" rel="noopener"
          >Detech Solution Pvt.Ltd</a
        >
      </p>
    </div>
  </footer>
</template>
