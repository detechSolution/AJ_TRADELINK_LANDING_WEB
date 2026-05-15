<script setup lang="ts">
const config = useRuntimeConfig()

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About AJ Trade Link',
  url: `${String(config.public.siteUrl).replace(/\/$/, '')}/about`
}

const metrics = [
  { value: '2076 B.S.', label: 'Established in Nepal' },
  { value: '14+', label: 'Years of pharmaceutical market experience' },
  { value: 'Nepal', label: 'Healthcare and wellness market focus' }
]

const strategies = [
  {
    title: 'Quality-Focused Product Portfolio',
    text: 'We prioritize scientifically supported and high-quality products that meet evolving healthcare and wellness needs.'
  },
  {
    title: 'Customer-Centric Approach',
    text: 'We believe in building long-term relationships through trust, transparency, and responsive service.'
  },
  {
    title: 'Professional Market Execution',
    text: 'With extensive pharmaceutical industry experience, we apply strategic marketing, ethical promotion, and efficient distribution practices.'
  },
  {
    title: 'Sustainable Growth',
    text: 'Our goal is to achieve consistent and sustainable business growth while maintaining strong professional values.'
  },
  {
    title: 'Team Development & Commitment',
    text: 'We encourage teamwork, continuous learning, and dedication to achieve excellence in every aspect of our operations.'
  }
]

const galleryImages = [
  {
    src: '/founder/presentation.jpeg',
    alt: 'AJ Trade Link team member presenting annual sales review',
    title: 'Professional market review'
  },
  {
    src: '/founder/awarding.jpeg',
    alt: 'AJ Trade Link annual meeting award presentation',
    title: 'Recognition and commitment'
  },
  {
    src: '/founder/meeting.jpeg',
    alt: 'AJ Trade Link annual meeting with team members',
    title: 'Team alignment and planning'
  }
]
</script>

<template>
  <SEOHead
    title="About AJ Trade Link | Healthcare and Wellness Marketing"
    description="Learn about AJ Trade Link, a healthcare and wellness marketing company in Nepal delivering quality Nutraceutical, Cosmeceutical, and Wellness products."
    path="/about"
    :schema="schema"
  />

  <section class="about-hero">
    <div class="container about-hero-grid">
      <div class="about-hero-copy">
        <p class="eyebrow">Established in 2076 B.S.</p>
        <h1>Healthcare and wellness marketing with professional market execution.</h1>
        <p>
          AJ Trade Link is a dynamic and growth-oriented company delivering quality Nutraceutical, Cosmeceutical, and
          Wellness products across Nepal through trusted relationships, ethical practice, and focused execution.
        </p>
        <div class="about-metrics" aria-label="Company highlights">
          <article v-for="metric in metrics" :key="metric.value" class="about-metric">
            <strong>{{ metric.value }}</strong>
            <span>{{ metric.label }}</span>
          </article>
        </div>
      </div>

      <figure class="about-hero-media">
        <NuxtImg
          src="/founder/meeting.jpeg"
          alt="AJ Trade Link team meeting and annual review"
          width="760"
          height="570"
          sizes="sm:100vw md:50vw lg:600px"
          densities="x1"
          loading="eager"
        />
        <figcaption>
          Annual review, team planning, and professional healthcare market discussion.
        </figcaption>
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="container about-profile-layout">
      <div class="about-profile-copy">
        <SectionTitle
          title="Company Profile"
          description="A compact, dedicated team building long-term value in Nepal's healthcare and wellness market."
        />
        <div class="about-prose">
          <p>
            AJ Trade Link is engaged in the marketing and distribution of high-quality Nutraceutical, Cosmeceutical, and
            Wellness products across Nepal.
          </p>
          <p>
            With a strong commitment to quality, integrity, and customer satisfaction, the company aims to contribute
            toward healthier lifestyles and improved well-being through innovative healthcare and wellness solutions.
          </p>
          <p>
            Backed by over 14 years of professional experience in reputed pharmaceutical companies, AJ Trade Link
            combines industry knowledge, market understanding, and professional expertise to build trusted relationships
            with healthcare professionals, business partners, and consumers.
          </p>
        </div>
      </div>

      <aside class="about-profile-panel" aria-label="Company strengths">
        <h2>Built on practical experience and focused service.</h2>
        <ul>
          <li>High-quality Nutraceutical, Cosmeceutical, and Wellness products.</li>
          <li>Small yet highly dedicated and passionate team.</li>
          <li>Efficient service, sustainable growth, and stakeholder value.</li>
          <li>Professional relationships with healthcare partners and consumers.</li>
        </ul>
      </aside>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container about-statement-grid">
      <article class="about-statement">
        <p class="eyebrow">Our Mission</p>
        <h2>Safe, effective, and quality products that improve everyday well-being.</h2>
        <p>
          To provide safe, effective, and quality Nutraceutical, Cosmeceutical, and Wellness products that enhance
          health, confidence, and quality of life while maintaining the highest standards of professionalism, ethics, and
          customer care.
        </p>
      </article>
      <article class="about-statement">
        <p class="eyebrow">Our Vision</p>
        <h2>One of Nepal's most trusted healthcare and wellness marketing companies.</h2>
        <p>
          To continuously deliver innovative products, build strong partnerships, and create lasting value for customers
          and society.
        </p>
      </article>
    </div>
  </section>

  <section class="section about-strategy-section">
    <div class="container">
      <SectionTitle
        title="Our Core Strategy"
        description="A practical operating approach for product quality, customer relationships, market execution, sustainable growth, and team commitment."
        align="center"
      />
      <ol class="strategy-list">
        <li v-for="(strategy, index) in strategies" :key="strategy.title" class="strategy-item">
          <span aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
          <div>
            <h3>{{ strategy.title }}</h3>
            <p>{{ strategy.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <SectionTitle
        title="Inside AJ Trade Link"
        description="Real moments from meetings, reviews, and professional team activity."
        align="center"
      />
      <div class="about-gallery">
        <figure v-for="image in galleryImages" :key="image.src" class="about-gallery-item">
          <NuxtImg
            :src="image.src"
            :alt="image.alt"
            width="540"
            height="380"
            sizes="sm:100vw md:33vw lg:360px"
            densities="x1"
            loading="lazy"
          />
          <figcaption>{{ image.title }}</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container founder-layout">
      <figure class="founder-photo">
        <NuxtImg
          src="/founder/ceo.jpeg"
          alt="AJ Trade Link founder at annual sales meeting"
          width="560"
          height="560"
          sizes="sm:100vw md:42vw lg:480px"
          densities="x1"
          loading="lazy"
        />
      </figure>
      <div class="founder-copy">
        <SectionTitle
          title="Founder's Message"
          description="A message on AJ Trade Link's purpose, journey, and long-term commitment."
        />
        <div class="about-prose">
          <p>Welcome to AJ Trade Link.</p>
          <p>
            Since our establishment in 2076 B.S., our objective has been to contribute meaningfully to Nepal's growing
            healthcare and wellness sector through trusted Nutraceutical, Cosmeceutical, and Wellness solutions.
          </p>
          <p>
            With more than 14 years of experience in reputed pharmaceutical companies, we understand the importance of
            quality, professionalism, and strong business relationships. Our journey is driven by dedication, ethical
            business practices, and a commitment to customer satisfaction.
          </p>
          <p>
            At AJ Trade Link, we believe that sustainable growth comes through trust, innovation, and continuous
            improvement. Together with our dedicated team and valued partners, we look forward to creating a healthier
            and better future.
          </p>
          <p><strong>Thank you for your trust and support.</strong></p>
        </div>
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
