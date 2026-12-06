<template>
  <section class="enquiry" aria-labelledby="enquiry-heading">
    <div class="container enquiry-inner">
      <h2 id="enquiry-heading">Would AikidoDigital fit your organisation?</h2>
      <router-link class="btn btn-primary btn-ink" to="/contact">Ask about your organisation</router-link>
    </div>
  </section>
</template>

<style scoped>
.enquiry { padding-block: clamp(2rem, 4vw, 3.5rem); background: #fff1de; }
.enquiry-inner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem 2rem; }
.enquiry h2 { margin: 0; font-size: clamp(1.45rem, 2.5vw, 2rem); font-weight: 700; text-wrap: balance; }
.enquiry .btn:focus-visible { outline: 3px solid #49301c; outline-offset: 4px; }
</style>
