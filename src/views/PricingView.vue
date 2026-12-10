<template>
  <div class="pricing">
    <header class="intro">
      <div class="container intro-layout">
        <div>
          <p class="eyebrow">Annual subscriptions</p>
          <h1>Pricing that reflects your organisation</h1>
          <p class="lead mb-0">Whether you manage your own dojos, a network of affiliates or multiple organisations, Aikido Digital supports your organisational structure with straightforward annual subscriptions.</p>
        </div>
        <aside class="controller-note">
          <p class="eyebrow">Across all subscriptions</p>
          <p class="h4 fw-bold">Your organisation is always the data controller for its members’ data on the platform.</p>
          <p>Aikido Digital Limited acts as your data processor and handles this data on your instructions.</p>
          <router-link to="/privacy-policy#roles">How we handle personal data</router-link>
        </aside>
      </div>
    </header>

    <section class="band plans" aria-labelledby="plans-heading">
      <div class="container">
        <h2 id="plans-heading">Choose your organisational structure</h2>
        <div class="three-up cards">
          <article v-for="plan in subscriptions" :key="plan.topic" class="plan surface">
            <header>
              <p class="eyebrow">{{ plan.structure }} management</p>
              <h3>{{ plan.title }}</h3>
            </header>
            <p class="amount">{{ plan.price }} <span v-if="plan.annual">per year</span></p>
            <p>{{ plan.description }}</p>
            <ul class="included">
              <li v-for="item in plan.includes" :key="item">{{ item }}</li>
            </ul>
            <router-link class="btn btn-primary btn-ink" :to="{ path: '/contact', query: { topic: plan.topic } }">
              {{ enquiryTopics.get(plan.topic).label }}<span class="visually-hidden"> for {{ plan.title }}</span>
            </router-link>
          </article>
        </div>
        <div class="flexibility editorial-note mt-4">
          <h3 class="h5">Need more flexibility?</h3>
          <p class="mb-0">If your organisation has more than 500 members or requires more than five affiliates, <router-link to="/contact">get in touch to discuss your requirements</router-link>.</p>
        </div>
      </div>
    </section>

    <section class="container band" aria-labelledby="structure-heading">
      <h2 id="structure-heading">How each structure works</h2>
      <p class="section-intro">Members belong to a dojo. An organisation can run its own dojos and delegate some administrative tasks to affiliates, each of which manages its own dojos.</p>
      <div class="three-up">
        <figure v-for="plan in subscriptions" :key="plan.topic" class="surface diagram">
          <figcaption>{{ plan.structure }} example</figcaption>
          <ul class="tree" role="list"><StructureNode :node="plan.tree" /></ul>
        </figure>
      </div>
    </section>

    <section class="container pb-5" aria-labelledby="comparison-heading">
      <h2 id="comparison-heading">Compare subscriptions</h2>
      <p class="d-md-none mb-2">Scroll across to compare all three subscriptions.</p>
      <div class="table-responsive comparison" role="region" aria-labelledby="comparison-heading" tabindex="0">
        <table class="table mb-0">
          <caption class="visually-hidden">Annual pricing and allowances by subscription</caption>
          <thead>
            <tr>
              <th scope="col">Subscription</th>
              <th v-for="plan in subscriptions" :key="plan.topic" scope="col">{{ plan.title }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="[label, values] in comparison" :key="label">
              <th scope="row">{{ label }}</th>
              <td v-for="(value, index) in values" :key="index">{{ value }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="onboarding band" aria-labelledby="onboarding-heading">
      <div class="container two-up">
        <div>
          <p class="eyebrow">Managed onboarding</p>
          <h2 id="onboarding-heading">Supporting your organisation from day one</h2>
          <p>Every organisation is onboarded directly by Aikido Digital. We work with your organisation to understand its structure and requirements, helping ensure the platform is configured appropriately from the outset.</p>
        </div>
        <ol class="steps">
          <li><router-link to="/contact">Get in touch</router-link>.</li>
          <li>Discuss your organisational structure and requirements.</li>
          <li>Agree your subscription and complete the relevant agreements.</li>
          <li>Configure and onboard your organisation.</li>
          <li>Start using Aikido Digital.</li>
        </ol>
      </div>
    </section>

    <section class="container band faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading">Frequently asked questions</h2>
      <details v-for="[question, answer] in pricingFaqs" :key="question">
        <summary>{{ question }}</summary>
        <p>{{ answer }}</p>
      </details>
    </section>
  </div>
</template>

<script setup>
import StructureNode from '../components/StructureNode.vue'
import { enquiryTopics } from '../content/enquiries.mjs'
import { subscriptions, comparison, pricingFaqs } from '../content/pricing.mjs'
</script>

<style scoped>
.pricing { color: #26231f; }
.band, .intro { padding-block: clamp(2rem, 4vw, 4rem); }
.intro { background: linear-gradient(115deg, #ffdbb4, #ffad66); }
.intro-layout, .two-up, .three-up { display: grid; gap: 1.25rem; }
h1, h2, h3, figcaption { font-weight: 700; text-wrap: balance; }
h1 { max-width: 20ch; font-size: clamp(2.3rem, 4.4vw, 4rem); line-height: 1.06; letter-spacing: -.045em; }
h2 { font-size: clamp(1.65rem, 3vw, 2.4rem); letter-spacing: -.035em; margin-bottom: 1.25rem; }
h3 { font-size: clamp(1.35rem, 2vw, 1.7rem); margin: 0; }
.eyebrow { color: #754018; font-size: .8rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; margin-bottom: .5rem; }
.controller-note, .surface { background: white; border: 1px solid #dfd8d0; border-radius: 1rem; padding: clamp(1.15rem, 2vw, 1.75rem); }
.controller-note { border-left: .3rem solid #874418; }
.controller-note p { margin-bottom: .6rem; }
.pricing a:not(.btn) { color: #754018; text-underline-offset: .2em; }
.pricing :is(a, summary, .comparison):focus-visible { outline: 3px solid #874418; outline-offset: 2px; }
.plans { background: #f8f9fa; }
.plan { display: grid; gap: 1rem; align-content: start; border-top: .25rem solid var(--primary-orange); }
.plan > p { margin: 0; }
.amount { font-size: clamp(1.6rem, 2.5vw, 2.3rem); font-weight: 700; letter-spacing: -.04em; }
.amount span { font-size: 1rem; font-weight: 500; letter-spacing: normal; }
.included { border-top: 1px solid #dfd8d0; padding: .9rem 0 0 1.2rem; margin: 0; }
.included li { padding-block: .15rem; }
.included li::marker, .steps li::marker { color: #874418; }
.plan .btn { align-self: end; }
.flexibility h3 { margin-bottom: .3rem; }
.section-intro { max-width: 70ch; }
.diagram { margin: 0; }
figcaption { margin-bottom: .75rem; }
.tree { list-style: none; margin: 0; padding: 0; }
.comparison { border: 1px solid #dfd8d0; border-radius: .65rem; }
.comparison table { min-width: 42rem; table-layout: fixed; line-height: 1.4; }
.comparison :is(th, td) { padding: .8rem; vertical-align: middle; }
.comparison thead th { color: white; background-color: #38302b; }
.comparison tbody th { background-color: #fbf7f1; }
.onboarding { background: #fff1de; }
.steps { margin: 0; padding-left: 1.8rem; }
.steps li { padding: .45rem 0 .45rem .45rem; }
.steps li::marker { font-weight: 700; }
.faq { max-width: 55rem; }
details { border-top: 1px solid #d5cec7; }
details:last-child { border-bottom: 1px solid #d5cec7; }
summary { padding: 1rem .25rem; font-weight: 650; cursor: pointer; }
summary::marker { color: #874418; }
details p { padding-inline: .25rem; max-width: 75ch; }
@media (min-width: 992px) {
  .intro-layout, .two-up { align-items: center; grid-template-columns: 3fr 2fr; gap: clamp(2rem, 6vw, 6rem); }
  .three-up { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .plan { grid-row: span 5; grid-template-rows: subgrid; }
}
</style>
