<template>
  <div class="home">
    <section class="product-hero" aria-labelledby="home-heading">
      <div class="container hero-layout">
        <div>
          <h1 id="home-heading">Membership management for Aikido organisations</h1>
          <p class="hero-intro">Keep renewals, attendance and grading records together across your dojos.</p>
          <div class="hero-actions">
            <router-link to="/features" class="btn btn-primary btn-ink">Explore features</router-link>
            <router-link to="/contact">Ask a question</router-link>
          </div>
        </div>
        <section class="grading-example" aria-labelledby="grading-question">
          <p class="example-label">Grading authority · Worked example</p>
          <h2 id="grading-question">Who can award 1st dan on Saturday?</h2>
          <dl class="grade-limits">
            <div><dt>Association limit for Shidoin</dt><dd>2nd dan</dd></div>
            <div><dt>This instructor’s grant</dt><dd>1st dan</dd></div>
          </dl>
          <p class="grade-result"><span aria-hidden="true">✓</span> Can award 1st dan</p>
          <router-link to="/whats-new/grading-authority">See how grading authority works <span aria-hidden="true">→</span></router-link>
        </section>
      </div>
    </section>

    <section class="tasks section-space" aria-labelledby="tasks-heading">
      <div class="container">
        <h2 id="tasks-heading">Everyday work at your dojo</h2>
        <div class="task-grid">
          <article v-for="task in tasks" :key="task.to">
            <i :class="task.icon" aria-hidden="true"></i>
            <div>
              <h3><router-link :to="task.to">{{ task.title }}</router-link></h3>
              <p>{{ task.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section class="customers" aria-labelledby="customers-heading" data-nosnippet>
      <div class="container">
        <h2 id="customers-heading">Used by UK Aikido dojos and organisations</h2>
        <ul class="customer-list" role="list">
          <li v-for="customer in customers" :key="customer.name">
            <img :src="'/logos/' + customer.logo" alt="" loading="lazy" width="144" height="96">
            <span>{{ customer.name }}</span>
          </li>
        </ul>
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
  { title: 'Manage renewals', icon: 'far fa-calendar-days', to: '/features#membership-management', description: 'Members get an expiry reminder, renew online and receive a membership certificate.' },
  { title: 'Check grading authority', icon: 'fas fa-award', to: '/whats-new/grading-authority', description: 'Check which grades a visiting instructor can award before inviting them to sit on a grading panel.' },
  { title: 'Confirm attendance', icon: 'fas fa-user-group', to: '/whats-new/attendance-register', description: 'A parent can check in two children for the same class. After training, the instructor confirms who attended.' }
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
  padding-block: clamp(1.25rem, 3vw, 3rem);
}

.hero-layout {
  display: grid;
  align-items: center;
  gap: clamp(1.25rem, 4vw, 4rem);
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

.hero-intro { margin-block: .85rem 1.25rem; }
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1.5rem; }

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
.grade-limits {
  margin: 1rem 0 .7rem;
  border: 1px solid #cec8c0;
  border-radius: .5rem;
}
.grade-limits div { display: flex; justify-content: space-between; align-items: baseline; gap: .5rem; padding: .35rem .85rem; }
.grade-limits div + div { border-top: 1px solid #ded9d2; }
.grade-limits dt { font-weight: 400; }
.grade-limits dd { margin: 0; white-space: nowrap; font-weight: 700; }
.grade-result { background: #e8f1df; color: #19421d; padding: .45rem .85rem; border-radius: .4rem; font-weight: 700; margin-bottom: .75rem; }
.grade-result span { margin-right: .4rem; }

.home a:not(.btn) {
  color: var(--accent);
  font-weight: 650;
  text-underline-offset: .2em;
}
.home a:focus-visible { outline: 3px solid #49301c; outline-offset: 4px; }

.section-space { padding-block: clamp(1.5rem, 3vw, 3rem); }
.section-space h2 { font-size: clamp(1.65rem, 3vw, 2.55rem); letter-spacing: -.035em; }
.section-intro { margin: .65rem 0 0; }
.structure-layout, .structure-diagram { display: grid; gap: 1.5rem; }
.structure-diagram { align-items: center; gap: 2rem; }
.association-group, .dojo-group, .member-group {
  padding: .45rem .9rem;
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
.customers { padding-block: 1.5rem; background: #faf5ed; }
.customers h2 { margin: 0 0 1rem; font-size: 1.25rem; }
.customer-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .75rem;
  padding: 0;
  margin: 0;
  list-style: none;
}
.customer-list li {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: .5rem;
  padding: .8rem .5rem;
  background: #fff;
  border-radius: .5rem;
  text-align: center;
  line-height: 1.3;
  font-weight: 600;
}
.customer-list img { display: block; width: 100%; max-width: 9rem; height: 6rem; object-fit: contain; }
.task-grid { display: grid; gap: 1.5rem; margin-top: 1.25rem; }
.task-grid article { display: flex; gap: 1rem; border-top: 1px solid var(--accent); padding-top: 1rem; }
.task-grid i { flex: 0 0 1.7rem; text-align: center; margin-top: .2rem; color: var(--accent); font-size: 1.5rem; }
.task-grid h3 { font-size: 1.32rem; margin-bottom: .35rem; }
.task-grid p { max-width: 42ch; margin: 0; }

@media (min-width: 576px) {
  .customer-list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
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
  .customer-list { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .structure-layout { grid-template-columns: 4fr 5fr; align-items: center; gap: 4rem; }
}

@media (min-width: 768px) {
  .hero-layout { grid-template-columns: 1fr 1fr; }
  .task-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 767.98px) {
  .hero-actions { flex-direction: column; gap: .4rem; }
  .hero-actions .btn { width: 100%; }
  .hero-actions a:not(.btn) { padding-block: .35rem; }
  .grading-example { padding: 1rem; }
  .task-grid { gap: .9rem; }
}
</style>
