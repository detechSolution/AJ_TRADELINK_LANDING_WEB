<script setup lang="ts">
import { categories } from "~/data/categories";
import { products } from "~/data/products";

const config = useRuntimeConfig();
const featuredProducts = products.slice(0, 6);
const featuredCategories = categories.slice(0, 3);

const whatsappHref = computed(() => {
  const text = encodeURIComponent(
    "Hello AJ Trade Link, I would like to enquire about your products."
  );
  return `https://wa.me/${config.public.whatsappNumber}?text=${text}`;
});

const categoryName = (slug: string) =>
  categories.find((category) => category.slug === slug)?.name ||
  "Product Portfolio";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AJ Trade Link",
  url: config.public.siteUrl,
  email: config.public.contactEmail,
  telephone: config.public.contactPhone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  sameAs: [whatsappHref.value],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AJ Trade Link",
  url: config.public.siteUrl,
};
</script>

<template>
  <SEOHead
    title="AJ Trade Link | Healthcare and Wellness Marketing in Nepal"
    description="AJ Trade Link is a healthcare and wellness marketing company in Nepal delivering quality Nutraceutical, Cosmeceutical, and Wellness products."
    path="/"
    image="/banner-img/banner-1.jpeg"
    :schema="[organizationSchema, websiteSchema]"
  />

  <HeroSection
    title="Healthcare and Wellness Marketing Company in Nepal"
    subtitle="AJ Trade Link delivers quality Nutraceutical, Cosmeceutical, and Wellness products through trusted healthcare solutions, professional market execution, and reliable partner relationships."
    primary-label="Explore Portfolio"
    primary-to="/portfolio"
    secondary-label="Contact Us"
    secondary-to="/contact"
    carousel
  />

  <!-- <section class="section ">
    <div class="container highlight-grid">
      <article class="highlight-card">
        <span class="icon-pill" aria-hidden="true">Rx</span>
        <h2>Healthcare Marketing</h2>
        <p>Professional market execution for healthcare and wellness products across Nepal.</p>
      </article>
      <article class="highlight-card">
        <span class="icon-pill" aria-hidden="true">DC</span>
        <h2>Efficient Distribution</h2>
        <p>Distribution practices focused on service quality, reliability, and partner needs.</p>
      </article>
      <article class="highlight-card">
        <span class="icon-pill" aria-hidden="true">PF</span>
        <h2>Quality Portfolio</h2>
        <p>Nutraceutical, Cosmeceutical, and Wellness products presented for professional enquiries.</p>
      </article>
      <article class="highlight-card">
        <span class="icon-pill" aria-hidden="true">PS</span>
        <h2>Partner Support</h2>
        <p>Responsive communication for healthcare professionals, business partners, and customers.</p>
      </article>
    </div>
  </section> -->

  <section class="section">
    <div class="container home-profile-feature">
      <figure class="home-profile-image">
        <img
          src="/founder/meeting.jpeg"
          alt="AJ Trade Link team meeting and annual business review"
          width="1600"
          height="1200"
        />
      </figure>
      <div class="home-profile-copy">
        <h2>Premium Corporate Introduction</h2>
        <p class="home-profile-lead">
          AJ Trade Link bridges innovation and wellness through trusted
          healthcare solutions.
        </p>
        <div class="about-prose">
          <p>
            AJ Trade Link is an emerging healthcare and wellness marketing
            company in Nepal dedicated to delivering quality Nutraceutical,
            Cosmeceutical, and Wellness products. Guided by professionalism,
            integrity, and industry expertise, we aim to bridge innovation and
            wellness through trusted healthcare solutions.
          </p>
          <p>
            With extensive pharmaceutical market experience and a passionate
            team, we continue to build strong relationships with healthcare
            professionals, partners, and customers while contributing to
            healthier communities and sustainable growth.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Our Portfolio"
        description="Explore our product portfolio by therapeutic segment."
        align="center"
      />
      <div class="card-grid category-feature-grid portfolio-preview-grid">
        <CategoryCard
          v-for="category in featuredCategories"
          :key="category.id"
          :category="category"
        />
      </div>
      <div class="section-actions">
        <NuxtLink to="/portfolio" class="button button-secondary"
          >Show All Portfolio</NuxtLink
        >
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Selected Product Information"
        description="Explore selected products from the AJ Trade Link portfolio."
        align="center"
      />
      <div class="card-grid products-grid">
        <ProductCard
          v-for="product in featuredProducts"
          :key="product.id"
          :product="product"
          :category-name="categoryName(product.categorySlug)"
        />
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container why-section">
      <SectionTitle
        title="Why Choose AJ Trade Link"
        description="Our work is guided by experience, ethical practice, customer focus, and a strong commitment to healthcare and wellness advancement."
        align="center"
      />
      <div class="why-layout">
        <article class="why-lead-card">
          <p class="eyebrow">Market Experience</p>
          <strong>14+</strong>
          <h3>Years of pharmaceutical market experience</h3>
          <p>
            More than 14 years of pharmaceutical market experience informs our
            business decisions.
          </p>
        </article>
        <div class="why-list" aria-label="Reasons to choose AJ Trade Link">
          <article>
            <span>01</span>
            <div>
              <h3>Ethical business approach</h3>
              <p>
                Professional and ethical practices guide how we represent
                products and work with partners.
              </p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>Customer-focused team</h3>
              <p>
                Our dedicated team is focused on responsive service and
                long-term relationships.
              </p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>Quality and reliability</h3>
              <p>
                We maintain a strong commitment to quality, reliability, and
                responsible product communication.
              </p>
            </div>
          </article>
          <article>
            <span>04</span>
            <div>
              <h3>Wellness advancement</h3>
              <p>
                We keep a strong focus on healthcare and wellness advancement
                across our product portfolio.
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Our Partners"
        description="We build strong partnerships that support product availability, market growth, and long-term value."
        align="center"
      />
      <PartnerLogoGrid />
    </div>
  </section>

  <CTASection
    title="Looking for healthcare and wellness product information?"
    text="Contact AJ Trade Link for product enquiries, partnership opportunities, and professional business communication."
    primary-label="Contact Us"
    primary-to="/contact"
    secondary-label="WhatsApp Us"
    :secondary-href="whatsappHref"
  />
</template>
