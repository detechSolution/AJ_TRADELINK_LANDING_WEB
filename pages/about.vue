<script setup lang="ts">
const config = useRuntimeConfig()

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About AJ Trade Link',
  url: `${String(config.public.siteUrl).replace(/\/$/, '')}/about`
}
</script>

<template>
  <SEOHead
    title="About AJ Trade Link | Pharmaceutical Import and Distribution"
    description="Learn about AJ Trade Link, a pharmaceutical import and distribution company supporting healthcare access through quality products and reliable service."
    path="/about"
    :schema="schema"
  />

  <HeroSection
    title="About AJ Trade Link"
    subtitle="A trusted pharmaceutical import and distribution company committed to supporting healthcare access through quality products and reliable service."
    centered
  />

  <section class="section">
    <div class="container content-narrow">
      <SectionTitle title="Company Introduction" />
      <p>
        AJ Trade Link is a pharmaceutical import and distribution company focused on connecting quality healthcare
        products with the right market opportunities. The company supports product sourcing, portfolio presentation,
        distribution coordination, and business communication for healthcare related products.
      </p>
      <p>
        Our team values professional service, responsible communication, and dependable product handling. We aim to build
        long term relationships with manufacturers, healthcare businesses, and distribution partners.
      </p>
      <p>
        The company works with compliance awareness and a clear focus on responsible product representation. Final
        product information, documents, and imagery will be updated from official client-approved sources.
      </p>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container two-card-grid">
      <article class="statement-card">
        <h2>Our Mission</h2>
        <p>
          To support healthcare providers and partners by making quality pharmaceutical and healthcare products
          accessible through dependable import and distribution services.
        </p>
      </article>
      <article class="statement-card">
        <h2>Our Vision</h2>
        <p>
          To become a trusted name in pharmaceutical distribution by building long term partnerships based on quality,
          reliability, and professional service.
        </p>
      </article>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Professional Healthcare Business Support"
        description="AJ Trade Link supports practical import, distribution, and partner communication needs."
        align="center"
      />
      <div class="service-grid">
        <article class="service-card">
          <h3>Import and Sourcing</h3>
          <p>Supplier communication and sourcing support for approved healthcare products.</p>
        </article>
        <article class="service-card">
          <h3>Distribution Support</h3>
          <p>Coordination for product availability and professional market communication.</p>
        </article>
        <article class="service-card">
          <h3>Product Portfolio Management</h3>
          <p>Organized product information for business and professional enquiry purposes.</p>
        </article>
        <article class="service-card">
          <h3>Partner Communication</h3>
          <p>Clear communication with healthcare manufacturers, suppliers, and customers.</p>
        </article>
        <article class="service-card">
          <h3>Market Representation</h3>
          <p>Professional product representation for healthcare and pharmaceutical partners.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <SectionTitle
        title="The Values Behind Our Work"
        description="Our communication and product handling are guided by practical professional standards."
        align="center"
      />
      <div class="value-grid">
        <article><span aria-hidden="true">QL</span><h3>Quality</h3></article>
        <article><span aria-hidden="true">TR</span><h3>Trust</h3></article>
        <article><span aria-hidden="true">RS</span><h3>Responsibility</h3></article>
        <article><span aria-hidden="true">PR</span><h3>Professionalism</h3></article>
        <article><span aria-hidden="true">SV</span><h3>Service</h3></article>
      </div>
    </div>
  </section>

  <CTASection
    title="Work with AJ Trade Link"
    primary-label="View Portfolio"
    primary-to="/portfolio"
    secondary-label="Contact Us"
    secondary-to="/contact"
  />
</template>
