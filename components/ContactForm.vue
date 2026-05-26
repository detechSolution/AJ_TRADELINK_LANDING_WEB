<script setup lang="ts">
const form = reactive({
  fullName: "",
  email: "",
  message: "",
});

const submitted = ref(false);
const errorMessage = ref("");
const isSubmitting = ref(false);

const submitForm = async () => {
  errorMessage.value = "";
  submitted.value = false;

  if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
    errorMessage.value =
      "Please provide your name, email address, and message.";
    return;
  }

  isSubmitting.value = true;

  try {
    await $fetch("/api/contact", {
      method: "POST",
      body: {
        fullName: form.fullName,
        email: form.email,
        message: form.message,
      },
    });

    submitted.value = true;
    Object.assign(form, {
      fullName: "",
      email: "",
      message: "",
    });
  } catch (error) {
    const fetchError = error as { statusMessage?: string; data?: { statusMessage?: string } };
    errorMessage.value =
      fetchError.data?.statusMessage ||
      fetchError.statusMessage ||
      "Unable to send your message right now. Please try again later.";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <form
    class="contact-form simple-contact-form"
    novalidate
    @submit.prevent="submitForm"
  >
    <h2>Get in Touch</h2>
    <p class="contact-form-intro">
      Send a product inquiry or business message. Our team will review it and
      respond through email.
    </p>
    <div v-if="submitted" class="form-success" role="status">
      Thank you for contacting <b>AJ Trade Link.</b> Our team will get back to
      you soon.
    </div>
    <div v-if="errorMessage" class="form-error" role="alert">
      {{ errorMessage }}
    </div>

    <div class="form-grid">
      <label>
        <span class="sr-only">Your Name</span>
        <input
          v-model="form.fullName"
          type="text"
          name="fullName"
          autocomplete="name"
          placeholder="Your Name"
          required
        />
      </label>
      <label>
        <span class="sr-only">Your Email</span>
        <input
          v-model="form.email"
          type="email"
          name="email"
          autocomplete="email"
          placeholder="Your Email"
          required
        />
      </label>
    </div>

    <label>
      <span class="sr-only">Your Message</span>
      <textarea
        v-model="form.message"
        name="message"
        rows="8"
        placeholder="Write your message"
        required
      />
    </label>

    <button type="submit" class="button" :disabled="isSubmitting">
      {{ isSubmitting ? "Sending..." : "Send Message" }}
    </button>
  </form>
</template>
