<script setup lang="ts">
const config = useRuntimeConfig();

const schema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About AJ Trade Link",
  url: `${String(config.public.siteUrl).replace(/\/$/, "")}/about`,
};

const metrics = [
  { value: "2076 B.S.", label: "Established in Nepal" },
  { value: "14+", label: "Years of market experience" },
  { value: "Nepal", label: "Healthcare and wellness focus" },
];

const statements = [
  {
    title: "Our Mission",
    icon: "mission",
    text: "To provide safe, effective, and quality Nutraceutical, Cosmeceutical, and Wellness products that enhance health, confidence, and quality of life while maintaining professionalism, ethics, and customer care.",
  },
  {
    title: "Our Vision",
    icon: "vision",
    text: "To become one of Nepal's most trusted healthcare and wellness marketing companies by continuously delivering innovative products, strong partnerships, and lasting value.",
  },
  {
    title: "Our Values",
    icon: "values",
    text: "We work with quality, integrity, customer focus, ethical practice, and a commitment to sustainable growth for healthcare professionals, partners, consumers, and society.",
  },
];

const profilePoints = [
  "Marketing and distribution of Nutraceutical, Cosmeceutical, and Wellness products across Nepal.",
  "Industry knowledge supported by more than 14 years of pharmaceutical business expertise.",
  "Trusted relationships with healthcare professionals, business partners, and consumers.",
  "Focused service, practical execution, and long-term stakeholder value.",
];

const strategies = [
  {
    title: "Quality-Focused Product Portfolio",
    text: "We prioritize scientifically supported and high-quality products that meet evolving healthcare and wellness needs.",
  },
  {
    title: "Customer-Centric Approach",
    text: "We build long-term relationships through trust, transparency, and responsive service.",
  },
  {
    title: "Professional Market Execution",
    text: "We apply strategic marketing, ethical promotion, and efficient distribution practices.",
  },
  {
    title: "Sustainable Growth",
    text: "We pursue consistent growth while maintaining strong professional values.",
  },
  {
    title: "Team Development & Commitment",
    text: "We encourage teamwork, continuous learning, and dedication to operational excellence.",
  },
];
</script>

<template>
  <SEOHead
    title="About AJ Trade Link | Healthcare and Wellness Marketing"
    description="Learn about AJ Trade Link, a healthcare and wellness marketing company in Nepal delivering quality Nutraceutical, Cosmeceutical, and Wellness products."
    path="/about"
    :schema="schema"
  />

  <section class="page-pattern-banner">
    <div class="container">
      <h1>ABOUT US</h1>
    </div>
  </section>

  <section class="section">
    <div class="container about-profile-feature">
      <div class="about-profile-main">
        <p class="eyebrow">Company Profile</p>
        <h1>About <span>AJ Trade Link</span></h1>
        <div class="about-prose">
          <p>
            <b>AJ Trade Link</b> is engaged in the marketing and distribution of
            high-quality Nutraceutical, Cosmeceutical, and Wellness products
            across Nepal.
          </p>
          <p>
            With a strong commitment to quality, integrity, and customer
            satisfaction, the company aims to contribute toward healthier
            lifestyles and improved well-being through innovative healthcare and
            wellness solutions.
          </p>
          <p>
            Backed by professional experience in reputed pharmaceutical
            companies, <b>AJ Trade Link</b> combines industry knowledge, market
            understanding, and practical expertise to build trusted
            relationships with healthcare professionals, business partners, and
            consumers.
          </p>
        </div>
      </div>
      <figure class="about-profile-image">
        <img
          src="/founder/team.jpg"
          alt="AJ Trade Link team discussion and annual review meeting"
          width="1600"
          height="1200"
        />
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="container about-statement-feature">
      <figure class="about-statement-image">
        <img
          src="/founder/award.JPG"
          alt="AJ Trade Link award ceremony"
          width="1600"
          height="1200"
        />
      </figure>
      <div class="about-statement-card-grid">
        <article
          v-for="statement in statements"
          :key="statement.title"
          class="about-statement-card"
        >
          <span class="about-statement-icon" aria-hidden="true">
            <svg
              v-if="statement.icon === 'mission'"
              viewBox="0 0 24 24"
              fill="none"
              focusable="false"
            >
              <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
              <path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
              <path d="M12 12h7" />
            </svg>
            <svg
              v-else-if="statement.icon === 'vision'"
              viewBox="0 0 24 24"
              fill="none"
              focusable="false"
            >
              <path
                d="M3 12s3.4-5.5 9-5.5 9 5.5 9 5.5-3.4 5.5-9 5.5S3 12 3 12Z"
              />
              <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" focusable="false">
              <path
                d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.7A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"
              />
              <path d="M9.5 11.5h5" />
            </svg>
          </span>
          <h2>{{ statement.title }}</h2>
          <p>{{ statement.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Our Core Strategy"
        description="A practical operating approach for product quality, customer relationships, market execution, sustainable growth, and team commitment."
        align="center"
      />
      <div class="about-strategy-grid">
        <article
          v-for="(strategy, index) in strategies"
          :key="strategy.title"
          class="about-strategy-card"
        >
          <span aria-hidden="true">{{
            String(index + 1).padStart(2, "0")
          }}</span>
          <h3>{{ strategy.title }}</h3>
          <p>{{ strategy.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container about-definition-panel">
      <div>
        <p class="eyebrow">What Defines Us</p>
        <h2>
          Built around quality products, professional relationships, and
          consistent market execution.
        </h2>
      </div>
      <ul>
        <li v-for="point in profilePoints" :key="point">{{ point }}</li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="container founder-message-feature">
      <figure class="founder-message-image">
        <img
          src="/founder/ceo.jpeg"
          alt="Founder of AJ Trade Link"
          width="2048"
          height="2048"
        />
        <!-- <figcaption>Founder, AJ Trade Link</figcaption> -->
      </figure>
      <div class="about-prose">
        <p class="eyebrow">Founder Message</p>
        <h2>
          Our journey is guided by trust, ethical practice, and continuous
          improvement.
        </h2>
        <p>Welcome to <b>AJ Trade Link.</b></p>
        <p>
          Since our establishment in 2076 B.S., our objective has been to
          contribute meaningfully to Nepal's growing healthcare and wellness
          sector through trusted Nutraceutical, Cosmeceutical, and Wellness
          solutions.
        </p>
        <p>
          With more than 14 years of expertise in pharmaceutical business, we
          understand the importance of quality, professionalism, and strong
          business relationships. Our journey is driven by dedication, ethical
          business practices, and a commitment to customer satisfaction.
        </p>
        <p>
          Sustainable growth comes through trust, innovation, and continuous
          improvement. Together with our dedicated team and valued partners, we
          look forward to creating a healthier and better future.
        </p>
        <p><strong>Thank you for your trust and support.</strong></p>
        <div>
          <p class="primary"><strong>Ajit Gurung</strong></p>
          <p><strong>Founder</strong></p>
        </div>
      </div>
    </div>
  </section>

  <!-- <CTASection
    title="Work with AJ Trade Link"
    primary-label="View Portfolio"
    primary-to="/portfolio"
    secondary-label="Contact Us"
    secondary-to="/contact"
  /> -->
</template>
