<template>
  <div><section class="container py-5"><div class="marketing-copy mx-auto">
    <h1 class="display-5 fw-bold">Security &amp; Data Protection</h1>
    <p class="lead">Understand the controls available to help your organisation manage member information responsibly.</p>
    <h2 class="h3 mt-5">Access and accountability</h2><p>AikidoDigital supports role-based access, two-factor authentication and administrative audit logs. These help organisation officers manage access and review changes within the platform.</p>
    <h2 class="h3 mt-5">Data handling</h2><p>Our <router-link to="/privacy-policy">Privacy Policy</router-link> explains how personal information is handled, including retention and security measures. Our <router-link to="/sub-processors">Sub-Processors page</router-link> lists the providers used to deliver the platform.</p>
    <h2 class="h3 mt-5">Payments and agreements</h2><p>AikidoDigital does not process payments directly. Service terms are covered by individual organisation contracts. <router-link to="/contact">Contact us to discuss your organisation’s requirements.</router-link></p>
    <h2 class="h3 mt-5">Questions about data protection?</h2><p>Tell us about your administrator roles and the information your organisation needs to manage. <router-link to="/contact?topic=data-protection">{{ enquiryTopics.get('data-protection').label }}</router-link>.</p>
  </div></section></div>
</template>
<script setup>
import { enquiryTopics } from '../content/enquiries.mjs'
</script>
