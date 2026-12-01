<template>
  <div class="home">
    <section class="product-hero" aria-labelledby="home-heading">
      <div class="container hero-layout">
        <div>
          <h1 id="home-heading">Membership management for Aikido organisations</h1>
          <p class="hero-intro">Manage renewals, grading authority and member records across your dojos.</p>
          <router-link to="/features" class="btn btn-primary">Explore features</router-link>
        </div>
        <figure class="grading-example">
          <figcaption>
            <p class="example-label">Grading authority</p>
            <h2>Who can award 1st dan at Saturday’s grading?</h2>
            <p>In this example, Shidoin can be authorised to grade up to 2nd dan across the association’s dojos. Each instructor needs an individual grant.</p>
          </figcaption>
          <div class="grading-crop">
            <img src="/marketing/grading-authority-settings.webp" width="2704" height="922"
              alt="Example Shidoin policy. Maximum awardable grade is Nidan (2nd Dan), across all organisation dojos.">
          </div>
          <router-link to="/whats-new/grading-authority">See how grading authority works</router-link>
        </figure>
      </div>
    </section>

    <section class="structure section-space" aria-labelledby="structure-heading">
      <div class="container structure-layout">
        <div>
          <h2 id="structure-heading">How your dojos fit together</h2>
          <p class="section-intro">Members belong to dojos within an association or region. Your association can operate independently or affiliate with a governing body.</p>
        </div>
        <div class="structure-diagram" role="img"
          aria-label="An association or region contains dojos, and each dojo has members. Affiliation with a governing body is optional.">
          <div class="association-group">
            Association or region
            <div class="dojo-group">
              Dojos
              <div class="member-group">Members</div>
            </div>
          </div>
          <div class="affiliation">
            <span>Optional affiliation</span>
            <strong>Governing body</strong>
          </div>
        </div>
      </div>
    </section>

    <section class="customers" aria-labelledby="customers-heading" data-nosnippet>
      <div class="container">
        <h2 id="customers-heading">Used by UK Aikido organisations</h2>
        <ul class="customer-list" role="list">
          <li v-for="customer in customers" :key="customer.name">
            <img :src="'/logos/' + customer.logo" :alt="customer.name" loading="lazy" width="110" height="76">
          </li>
        </ul>
      </div>
    </section>

    <section class="tasks section-space" aria-labelledby="tasks-heading">
      <div class="container">
        <h2 id="tasks-heading">Everyday work at your dojo and association</h2>
        <div class="task-grid">
          <article v-for="task in tasks" :key="task.to">
            <h3><router-link :to="task.to">{{ task.title }}</router-link></h3>
            <p>{{ task.description }}</p>
          </article>
        </div>
      </div>
    </section>
    <OrganisationEnquiry />
  </div>
</template>

<script setup>
import OrganisationEnquiry from '../components/OrganisationEnquiry.vue'

defineOptions({ name: 'HomeView' })

const customers = [
  { name: 'Joint Aikikai Council', logo: 'joint-aikikai-council.jpg' },
  { name: 'British Birankai', logo: 'british-birankai.jpeg' },
  { name: 'United Kingdom Aikikai', logo: 'united-kingdom-aikikai.png' },
  { name: 'Aikido Bedford', logo: 'aikido-bedford.jpg' },
  { name: 'Leicester Aikikai', logo: 'leicester-aikikai.png' },
  { name: 'British Aikikai', logo: 'british-aikikai.png' }
]
const tasks = [
  { title: 'Manage renewals', to: '/features#membership-management', description: 'Members get an expiry reminder, renew online and receive a membership certificate.' },
  { title: 'Check grading authority', to: '/whats-new/grading-authority', description: 'Check which grades a visiting instructor can award before inviting them to sit on a grading panel.' },
  { title: 'Confirm class attendance', to: '/whats-new/attendance-register', description: 'A parent can check in two children for the same class. After training, the instructor confirms who attended.' }
]
</script>

<style scoped>
.home {
  --ink: #26231f;
  --accent: #873c14;
  color: var(--ink);
}

.product-hero {
  background: linear-gradient(115deg, #ffdbb4, #ffad66);
  padding-block: clamp(2rem, 5vw, 5rem);
}

.hero-layout {
  display: grid;
  align-items: center;
  gap: clamp(1.75rem, 5vw, 5rem);
}

.home h1, .home h2, .home h3 {
  text-wrap: balance;
  font-weight: 700;
}

.home h1 {
  max-width: 18ch;
  font-size: clamp(2.25rem, 4.4vw, 4rem);
  line-height: 1.06;
  letter-spacing: -.045em;
}

.hero-intro, .section-intro {
  max-width: 53ch;
  font-size: clamp(1.05rem, 1.6vw, 1.25rem);
}

.hero-intro { margin-block: 1.2rem 1.6rem; }
.product-hero .btn { background: var(--ink); border-color: var(--ink); color: #fff; }
.product-hero .btn:hover { background: #503220; }

.grading-example {
  margin: 0;
  padding: clamp(1.25rem, 3vw, 2.25rem);
  background: #fff;
  border: 1px solid #bea58e;
  border-radius: 1rem;
  box-shadow: 0 .5rem 1.5rem rgb(60 36 16 / 9%);
}

.example-label { color: var(--accent); font-weight: 700; margin-bottom: .5rem; }
.grading-example h2 { font-size: clamp(1.45rem, 2.4vw, 2rem); line-height: 1.15; }
.grading-example figcaption > p:last-child { margin: .85rem 0 1rem; }

.grading-crop {
  position: relative;
  overflow: hidden;
  max-width: 26rem;
  aspect-ratio: 785 / 215;
  border: 1px solid #ded9d2;
  border-radius: .4rem;
  margin-bottom: 1rem;
}

/* Crop the 785px-wide Shidoin grade field from the 2704px screenshot. */
.grading-crop img {
  position: absolute;
  max-width: none;
  width: calc(100% * 2704 / 785);
  height: auto;
  left: calc(-100% * 1099 / 785);
  top: 0;
  transform: translateY(-45.3%);
}

.home a:not(.btn) {
  color: var(--accent);
  font-weight: 650;
  text-underline-offset: .2em;
}
.home a:focus-visible { outline: 3px solid #49301c; outline-offset: 4px; }

.section-space { padding-block: clamp(2.25rem, 5vw, 4.25rem); }
.section-space h2 { font-size: clamp(1.65rem, 3vw, 2.55rem); letter-spacing: -.035em; }
.section-intro { margin: .65rem 0 0; }
.structure-layout, .structure-diagram { display: grid; gap: 1.5rem; }
.structure-diagram { align-items: center; gap: 2rem; }
.association-group, .dojo-group, .member-group {
  padding: .75rem 1rem;
  border: 1px solid #ad805f;
  border-radius: .6rem;
  font-weight: 650;
}
.association-group { background: #fff1de; }
.dojo-group { margin-top: .5rem; background: #fffaf4; }
.member-group { margin-top: .5rem; background: white; }
.affiliation {
  position: relative;
  padding: .65rem 1rem;
  border: 1px dashed var(--accent);
  border-radius: .6rem;
}
.affiliation::before {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 100%;
  height: calc(2rem + 1px);
  border-left: 2px dashed var(--accent);
}
.affiliation span { display: block; color: var(--accent); font-size: .95rem; }
.affiliation strong { font-size: 1.1rem; }
.customer-list { padding: 0; margin: 0; list-style: none; }

.customers { padding-block: 1.5rem; background: #faf7f2; }
.customers h2 { font-size: 1.12rem; }
.customer-list { display: grid; grid-template-columns: repeat(6, 1fr); gap: .75rem; }
.customer-list li { display: grid; place-items: center; padding: .5rem; background: white; border-radius: .4rem; }
.customer-list img { width: 100%; max-width: 7rem; height: 4.75rem; object-fit: contain; }
.task-grid { display: grid; gap: 1.5rem; margin-top: 1.5rem; }
.task-grid article { border-top: 2px solid #d8b797; padding-top: 1rem; }
.task-grid h3 { font-size: 1.32rem; }
.task-grid p { max-width: 42ch; margin: 0; }

@media (min-width: 576px) {
  .structure-diagram { grid-template-columns: minmax(0, 1fr) auto; }
  .affiliation::before {
    left: auto;
    right: 100%;
    bottom: 50%;
    width: calc(2rem + 1px);
    height: 0;
    border-left: 0;
    border-top: 2px dashed var(--accent);
  }
}

@media (min-width: 992px) {
  .structure-layout { grid-template-columns: 4fr 5fr; align-items: center; gap: 4rem; }
}

@media (min-width: 768px) {
  .hero-layout { grid-template-columns: 1fr 1fr; }
  .task-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 767.98px) {
  .customer-list { grid-template-columns: repeat(3, 1fr); }
}
</style>
