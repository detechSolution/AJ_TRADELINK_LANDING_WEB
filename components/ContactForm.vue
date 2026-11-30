<script setup lang="ts">
const config = useRuntimeConfig();

const form = reactive({
  fullName: "",
  email: "",
  message: "",
});

const opened = ref(false);
const errorMessage = ref("");

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const submitForm = () => {
  errorMessage.value = "";
  opened.value = false;

  const fullName = form.fullName.trim();
  const email = form.email.trim();
  const message = form.message.trim();

  if (!fullName || !email || !message) {
    errorMessage.value =
      "Please provide your name, email address, and message.";
    return;
  }

  if (!isValidEmail(email)) {
    errorMessage.value = "Please provide a valid email address.";
    return;
  }

  const subject = `Website inquiry from ${fullName}`;
  const body = [
    `Name: ${fullName}`,
    `Email: ${email}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const href = `mailto:${config.public.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
  opened.value = true;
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
      Send a product inquiry or business message. This opens your email app
      with the message ready to send to AJ Trade Link.
    </p>
    <div v-if="opened" class="form-success" role="status">
      Your email app should open with this message. Press Send there to deliver
      it to <b>AJ Trade Link.</b>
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

    <button type="submit" class="button">Send Message</button>
  </form>
</template>
