<script setup lang="ts">
const config = useRuntimeConfig();

const whatsappHref = computed(() => {
  const text = encodeURIComponent(
    "Hello AJ Trade Link, I would like to inquire about your products."
  );
  return `https://wa.me/${config.public.whatsappNumber}?text=${text}`;
});

const contactCards = [
  { title: "Location", text: config.public.companyAddress },
  { title: "Email Us", text: config.public.contactEmail },
  { title: "Call Us", text: config.public.contactPhone },
  { title: "Opening Time", text: "Sunday to Friday, 10:30 am-5:30 pm" },
];

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact AJ Trade Link",
  url: `${String(config.public.siteUrl).replace(/\/$/, "")}/contact`,
  mainEntity: {
    "@type": "Organization",
    name: config.public.companyName,
    email: config.public.contactEmail,
    telephone: config.public.contactPhone,
    address: config.public.companyAddress,
  },
};
</script>

<template>
  <SEOHead
    title="Contact AJ Trade Link | Product and Partnership inquiries"
    description="Contact AJ Trade Link for healthcare and wellness product inquiries, partnership opportunities, and business communication."
    path="/contact"
    :schema="contactSchema"
  />

  <HeroSection
    title="CONTACT US"
    subtitle="Get in touch for product inquiries, partnership opportunities, and business communication."
    centered
  />

  <section class="section">
    <div class="container contact-layout contact-layout-reversed">
      <div class="contact-form-panel">
        <ContactForm />
      </div>
      <aside class="contact-info-stack" aria-label="Contact information">
        <article
          v-for="card in contactCards"
          :key="card.title"
          class="contact-card contact-info-box"
        >
          <h2>{{ card.title }}</h2>
          <p>{{ card.text }}</p>
        </article>
        <article class="contact-card contact-info-box">
          <h2>WhatsApp</h2>
          <p>Available for product and business inquiries.</p>
          <a
            :href="whatsappHref"
            target="_blank"
            rel="noopener"
            class="text-link"
            >Chat on WhatsApp</a
          >
        </article>
      </aside>
    </div>
  </section>
</template>
