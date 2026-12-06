<template>
  <section class="customers" aria-labelledby="customers-heading" data-nosnippet>
    <div class="container">
      <div class="customers-header">
        <h2 id="customers-heading">Used by UK Aikido dojos and organisations</h2>
        <button v-if="ready" type="button" aria-controls="customer-logos" @click="toggleRotation">
          {{ reducedMotion ? 'Show another logo' : paused ? 'Resume rotation' : 'Pause rotation' }}
        </button>
      </div>
      <ul id="customer-logos" ref="list" class="customer-list" role="list">
        <li v-for="(customer, index) in lineup" v-show="index < visibleCount" :key="customer.logo">
          <img :src="'/logos/' + customer.logo" alt="" width="240" height="160" loading="lazy">
          <span>{{ customer.name }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'

const customers = [
  { name: 'Joint Aikikai Council', logo: 'joint-aikikai-council.jpg' },
  { name: 'British Birankai', logo: 'british-birankai.jpeg' },
  { name: 'United Kingdom Aikikai', logo: 'united-kingdom-aikikai.png' },
  { name: 'Aikido Bedford', logo: 'aikido-bedford.jpg' },
  { name: 'Leicester Aikikai', logo: 'leicester-aikikai.png' },
  { name: 'British Aikikai', logo: 'british-aikikai.png' }
]

const visibleCount = 4
const lineup = shallowRef(customers)
const list = ref(null)
const ready = ref(false)
const paused = ref(false)
const reducedMotion = ref(false)
let motionPreference
let timer
let swapping = false
let remainingSlots = []
let previousSlot

function shuffled(items) {
  const result = [...items]
  for (let end = result.length - 1; end > 0; end--) {
    const index = Math.floor(Math.random() * (end + 1))
    const item = result[index]
    result[index] = result[end]
    result[end] = item
  }
  return result
}

function nextSlot() {
  if (!remainingSlots.length) {
    remainingSlots = shuffled(Array.from({ length: visibleCount }, (_, index) => index))
    if (remainingSlots[0] === previousSlot) remainingSlots.push(remainingSlots.shift())
  }
  previousSlot = remainingSlots.shift()
  return previousSlot
}

async function swapLogo() {
  if (swapping || !list.value || lineup.value.length <= visibleCount) return
  swapping = true
  try {
    const slot = nextSlot()
    const next = [...lineup.value]
    // The waiting logos take turns. Send the outgoing logo to the back of the queue.
    const [incoming] = next.splice(visibleCount, 1)
    next.push(next[slot])
    next[slot] = incoming
    if (!reducedMotion.value) {
      await list.value.children[slot].animate([{ opacity: 1 }, { opacity: 0 }], 350).finished
    }
    lineup.value = next
    await nextTick()
    if (list.value && !reducedMotion.value) {
      await list.value.children[slot].animate([{ opacity: 0 }, { opacity: 1 }], 350).finished
    }
  } finally {
    swapping = false
  }
}

function toggleRotation() {
  if (reducedMotion.value) swapLogo()
  else paused.value = !paused.value
}

function syncMotionPreference() {
  reducedMotion.value = motionPreference.matches
}

onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotionPreference()
  motionPreference.addEventListener('change', syncMotionPreference)
  lineup.value = shuffled(customers)
  ready.value = true
  timer = window.setInterval(() => {
    if (!paused.value && !reducedMotion.value && !document.hidden) swapLogo()
  }, 5000)
})

onBeforeUnmount(() => {
  window.clearInterval(timer)
  motionPreference?.removeEventListener('change', syncMotionPreference)
})
</script>

<style scoped>
.customers { padding-block: 1.5rem; background: #faf5ed; }
.customers-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: .5rem 1rem; margin-bottom: 1rem; }
.customers-header h2 { margin: 0; font-size: 1.25rem; font-weight: 700; text-wrap: balance; }
.customers-header button { padding: .4rem .75rem; background: white; color: #503220; border: 1px solid #ad805f; border-radius: .4rem; }
.customers-header button:focus-visible { outline: 3px solid #49301c; outline-offset: 2px; }
.customer-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; padding: 0; margin: 0; list-style: none; }
.customer-list li {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: .75rem;
  padding: 1rem .5rem;
  background: white;
  border-radius: .5rem;
  text-align: center;
  line-height: 1.3;
  font-weight: 600;
}
.customer-list img { width: 100%; max-width: 15rem; height: clamp(8rem, 14vw, 10rem); object-fit: contain; }
.customer-list span { min-height: 2.6em; }
@media (min-width: 768px) {
  .customer-list { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
</style>
