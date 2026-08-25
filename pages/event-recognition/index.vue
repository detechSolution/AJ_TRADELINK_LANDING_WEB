<script setup lang="ts">
const timelineEntries = [
  {
    id: "2082-08-25",
    dateLabel: "2082-08-25",
    eventTitle: "Annual Meeting 2083/84 & Team Recognition",
    eventDate: "16 August 2026",
    href: "/event-recognition/2082-08-25",
  },
].sort((a, b) => b.dateLabel.localeCompare(a.dateLabel));

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "AJ Trade Link Event & Recognition",
  description:
    "Date-based event and recognition timeline for AJ Trade Link meetings, milestones, and team moments.",
};
</script>

<template>
  <SEOHead
    title="Event & Recognition | AJ Trade Link"
    description="Browse AJ Trade Link event and recognition timeline organized by date."
    path="/event-recognition"
    image="/2082-08-25/annual-meeting-team-photo.jpeg"
    :schema="[pageSchema]"
  />

  <section class="page-pattern-banner">
    <div class="container">
      <h1>EVENT &amp; RECOGNITION</h1>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Gallery Timeline"
        description="Click a date to open its gallery."
        align="center"
      />

      <div class="event-page-layout event-page-layout-timeline-only">
        <nav
          class="event-timeline"
          :class="{ 'event-timeline-single': timelineEntries.length === 1 }"
          aria-label="Event timeline"
        >
          <NuxtLink
            v-for="(entry, index) in timelineEntries"
            :key="entry.id"
            :to="entry.href"
            class="event-timeline-item"
            :class="{
              'event-timeline-item-single': timelineEntries.length === 1,
              'event-timeline-item-left': index % 2 === 0,
              'event-timeline-item-right': index % 2 === 1,
            }"
          >
            <span class="event-timeline-connector" aria-hidden="true"></span>
            <span class="event-timeline-marker" aria-hidden="true">
              <span class="event-timeline-dot"></span>
            </span>
            <span class="event-timeline-copy">
              <strong>{{ entry.dateLabel }}</strong>
              <small>{{ entry.eventTitle }}</small>
              <small>{{ entry.eventDate }}</small>
            </span>
          </NuxtLink>
        </nav>
      </div>
    </div>
  </section>
</template>
