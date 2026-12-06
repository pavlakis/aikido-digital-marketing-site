<template>
  <div class="contact-page">
    <form
      class="contact-form"
      name="contact"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      aria-labelledby="contact-heading"
    >
      <input type="hidden" name="form-name" value="contact">
      <p hidden>
        <label>Leave this field empty <input name="bot-field" tabindex="-1" autocomplete="off"></label>
      </p>

      <header class="contact-header">
        <h1 id="contact-heading">Contact AikidoDigital</h1>
        <p>Ask a question or tell us what your dojo or organisation needs.</p>
      </header>

      <div class="row g-4">
        <div class="col-sm-6">
          <label for="contact-name" class="form-label">Your name</label>
          <input id="contact-name" class="form-control" name="name" type="text" autocomplete="name" required>
        </div>
        <div class="col-sm-6">
          <label for="contact-email" class="form-label">Email address</label>
          <input id="contact-email" class="form-control" name="email" type="email" autocomplete="email" required>
        </div>
        <div class="col-12">
          <label for="contact-organisation" class="form-label">Organisation <span>(optional)</span></label>
          <input id="contact-organisation" class="form-control" name="organisation" type="text" autocomplete="organization">
        </div>
        <div class="col-12">
          <label for="contact-message" class="form-label">Your message</label>
          <textarea id="contact-message" v-model="message" class="form-control" name="message" rows="5" required></textarea>
        </div>
      </div>

      <button class="btn btn-primary btn-ink mt-4" type="submit">Send message</button>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { enquiryTopics } from '../content/enquiries.mjs'

const route = useRoute()
const message = ref('')
watch(() => route.query.topic, (topic, previous) => {
  const previousQuestion = enquiryTopics.get(previous)?.question
  if (!message.value || message.value === previousQuestion) {
    message.value = enquiryTopics.get(topic)?.question || ''
  }
}, { immediate: true })
</script>

<style scoped>
.contact-page {
  padding: clamp(1.5rem, 5vw, 4rem) 1rem;
  background: #f8f9fa;
  color: var(--dark-gray);
}

.contact-form {
  max-width: 44rem;
  margin-inline: auto;
  padding: clamp(1.25rem, 4vw, 3rem);
  background: white;
  border: 1px solid #ddd;
  border-top: 0.3rem solid var(--primary-orange);
  border-radius: 1rem;
  box-shadow: 0 0.75rem 2rem rgb(38 38 38 / 7%);
}

.contact-header {
  margin-bottom: 1.75rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #ddd;
}

.contact-header h1 {
  margin-bottom: 0.6rem;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.035em;
}

.contact-header p {
  margin: 0;
  color: #535353;
}

.form-label {
  font-weight: 600;
}

.form-label span {
  color: #595959;
  font-weight: 400;
}

.form-control {
  padding: 0.7rem 0.9rem;
  border-color: #858585;
}

.form-control:focus,
.btn:focus-visible {
  outline: 3px solid #874418;
  outline-offset: 2px;
  box-shadow: none;
}

@media (max-width: 575.98px) {
  .contact-form .btn {
    width: 100%;
  }
}
</style>
