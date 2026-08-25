<script setup lang="ts">
const galleryEntry = {
  id: "2082-08-25",
  eventTitle: "Annual Meeting 2083/84",
  description:
    "A gallery from the AJ Trade Link annual meeting, budget review, and team recognition program in Kathmandu.",
  images: [
    {
      src: "/2082-08-25/annual-meeting-team-photo.jpeg",
      alt: "AJ Trade Link team group photo during the annual meeting.",
    },
    {
      src: "/2082-08-25/budget-meeting-presentation-lead.jpeg",
      alt: "Budget meeting presentation session at AJ Trade Link.",
    },
    {
      src: "/2082-08-25/annual-meeting-leadership-photo.jpeg",
      alt: "Leadership photo during the annual meeting.",
    },
    {
      src: "/2082-08-25/recognition-certificate-presentation.jpeg",
      alt: "Recognition certificate presentation during the event.",
    },
    {
      src: "/2082-08-25/recognition-certificate-team-member-1.jpeg",
      alt: "Recognition certificate handover to a team member.",
    },
    {
      src: "/2082-08-25/recognition-certificate-team-member-2.jpeg",
      alt: "Recognition handover to a second team member.",
    },
    {
      src: "/2082-08-25/budget-meeting-discussion-room.jpeg",
      alt: "Conference room discussion during the budget meeting.",
    },
    {
      src: "/2082-08-25/team-members-writing-notes.jpeg",
      alt: "Team members taking notes during the event.",
    },
    {
      src: "/2082-08-25/budget-meeting-wide-angle.jpeg",
      alt: "Wide angle view of the meeting room.",
    },
    {
      src: "/2082-08-25/recognition-certificate-team-member-3.jpeg",
      alt: "Recognition certificate handover to another team member.",
    },
    {
      src: "/2082-08-25/annual-meeting-recognition-photo.jpeg",
      alt: "Recognition photo in front of the annual meeting display.",
    },
    {
      src: "/2082-08-25/annual-meeting-team-member-portrait-1.jpeg",
      alt: "Annual meeting portrait of a team member with the event host.",
    },
    {
      src: "/2082-08-25/annual-meeting-team-member-portrait-3.jpeg",
      alt: "Annual meeting portrait of a third team member with the event host.",
    },
    {
      src: "/2082-08-25/annual-meeting-team-member-portrait-4.jpeg",
      alt: "Annual meeting portrait of a fourth team member with the event host.",
    },
    {
      src: "/2082-08-25/annual-meeting-group-photo-2.jpeg",
      alt: "Second group photo from the annual meeting session.",
    },
  ],
  videos: [
    "/2082-08-25/annual-meeting-video-1.mp4",
    "/2082-08-25/annual-meeting-video-2.mp4",
    "/2082-08-25/annual-meeting-video-3.mp4",
    "/2082-08-25/annual-meeting-video-4.mp4",
    "/2082-08-25/annual-meeting-video-5.mp4",
  ],
};

const mediaItems = [
  ...galleryEntry.images.map((image) => ({
    type: "image" as const,
    src: image.src,
    alt: image.alt,
  })),
  ...galleryEntry.videos.map((video, index) => ({
    type: "video" as const,
    src: video,
    alt: `Event video ${index + 1}`,
  })),
];

const activeMedia = ref<(typeof mediaItems)[number] | null>(null);

const activeMediaIndex = computed(() =>
  activeMedia.value
    ? mediaItems.findIndex((item) => item.src === activeMedia.value?.src)
    : -1
);

const openMedia = (item: (typeof mediaItems)[number]) => {
  activeMedia.value = item;
};

const showPreviousMedia = () => {
  if (activeMediaIndex.value < 0) return;
  const nextIndex =
    (activeMediaIndex.value - 1 + mediaItems.length) % mediaItems.length;
  activeMedia.value = mediaItems[nextIndex];
};

const showNextMedia = () => {
  if (activeMediaIndex.value < 0) return;
  const nextIndex = (activeMediaIndex.value + 1) % mediaItems.length;
  activeMedia.value = mediaItems[nextIndex];
};

const closeMedia = () => {
  activeMedia.value = null;
};

const handleOverlayKeydown = (event: KeyboardEvent) => {
  if (!activeMedia.value) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showPreviousMedia();
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showNextMedia();
  } else if (event.key === "Escape") {
    event.preventDefault();
    closeMedia();
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleOverlayKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleOverlayKeydown);
});

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `${galleryEntry.eventTitle} | AJ Trade Link`,
  description: galleryEntry.description,
};
</script>

<template>
  <SEOHead
    :title="`${galleryEntry.eventTitle} | AJ Trade Link`"
    :description="galleryEntry.description"
    path="/event-recognition/2082-08-25"
    image="/2082-08-25/annual-meeting-team-photo.jpeg"
    :schema="[pageSchema]"
  />

  <section class="page-pattern-banner">
    <div class="container">
      <h1>{{ galleryEntry.eventTitle.toUpperCase() }}</h1>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="event-page-gallery event-page-gallery-masonry">
        <button
          v-for="item in mediaItems"
          :key="item.src"
          type="button"
          class="event-page-gallery-item event-page-gallery-item-masonry"
          @click="openMedia(item)"
        >
          <NuxtImg
            v-if="item.type === 'image'"
            :src="item.src"
            :alt="item.alt"
            loading="lazy"
            decoding="async"
            format="webp"
            sizes="sm:50vw md:33vw lg:25vw"
          />
          <div v-else class="event-page-video-tile">
            <video :src="item.src" muted playsinline preload="metadata" />
            <span class="event-page-video-badge">Video</span>
          </div>
        </button>
      </div>
    </div>
  </section>

  <Teleport to="body">
    <div
      v-if="activeMedia"
      class="event-media-overlay"
      role="dialog"
      aria-modal="true"
      @click.self="closeMedia"
    >
      <button
        type="button"
        class="event-media-overlay-nav event-media-overlay-nav-prev"
        aria-label="Show previous media"
        @click="showPreviousMedia"
      >
        ‹
      </button>

      <button
        type="button"
        class="event-media-overlay-nav event-media-overlay-nav-next"
        aria-label="Show next media"
        @click="showNextMedia"
      >
        ›
      </button>

      <button
        type="button"
        class="event-media-overlay-close"
        aria-label="Close media viewer"
        @click="closeMedia"
      >
        x
      </button>

      <div class="event-media-overlay-panel">
        <NuxtImg
          v-if="activeMedia.type === 'image'"
          :src="activeMedia.src"
          :alt="activeMedia.alt"
          class="event-media-overlay-image"
          format="webp"
          sizes="100vw"
        />
        <video
          v-else
          :src="activeMedia.src"
          controls
          autoplay
          playsinline
          class="event-media-overlay-video"
        />
      </div>
    </div>
  </Teleport>
</template>
