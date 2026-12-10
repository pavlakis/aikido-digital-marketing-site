<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-white fixed-top" aria-label="Main navigation"
       @keydown.esc="closeWithEscape" @focusout="closeOnExit">
    <div class="container">
      <router-link class="navbar-brand d-flex align-items-center" to="/" aria-label="AikidoDigital Home" @click="isOpen = false">
        <img src="/aikido-digital-32x32-small.png" alt="AikidoDigital logo" width="32" height="32" />
        <span class="brand"><span class="brand-a">Aikido</span><span class="brand-d">Digital</span></span>
      </router-link>

      <button
        ref="toggleButton"
        class="navbar-toggler"
        type="button"
        @click="isOpen = !isOpen"
        :aria-expanded="isOpen"
        aria-controls="navbarNav"
        :aria-label="isOpen ? 'Close navigation' : 'Open navigation'">
        <span :class="isOpen ? 'btn-close' : 'navbar-toggler-icon'" aria-hidden="true"></span>
      </button>

      <div id="navbarNav" class="collapse navbar-collapse" :class="{ show: isOpen }">
        <ul class="navbar-nav ms-auto align-items-lg-center">
          <li v-for="link in links" :key="link.to" class="nav-item">
            <router-link class="nav-link" :to="link.to" :aria-current="currentSection(link.to)" @click="isOpen = false">
              {{ link.label }}
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { hasPublishedResources } from '../content/articles.mjs'

const links = [
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  ...(hasPublishedResources ? [{ to: '/resources', label: 'Resources' }] : []),
  { to: '/whats-new', label: 'What’s New' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' }
]
const route = useRoute()
const isOpen = ref(false)
const toggleButton = ref(null)

function currentSection(path) {
  if (route.meta.path === path) return 'page'
  if (route.meta.path?.startsWith(path + '/')) return 'location'
}

function closeWithEscape() {
  if (isOpen.value) {
    isOpen.value = false
    toggleButton.value.focus()
  }
}

function closeOnExit(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) isOpen.value = false
}

function resetMenu() {
  isOpen.value = false
}

watch(() => route.fullPath, resetMenu)
let desktopQuery
onMounted(() => {
  desktopQuery = window.matchMedia('(min-width: 992px)')
  desktopQuery.addEventListener('change', resetMenu)
})
onBeforeUnmount(() => desktopQuery?.removeEventListener('change', resetMenu))
</script>

<style>
.navbar { box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
.navbar-brand { font-weight: 700; color: #F27D2A; }
.navbar-brand .brand { display: inline-block; margin-left: 0.5rem; }
.navbar-brand .brand-a { color: #000000; }
.navbar-brand .brand-d { color: #ff0000; }
.navbar-toggler {
  display: inline-grid;
  place-items: center;
  min-width: 3rem;
  min-height: 2.75rem;
}
.navbar-toggler .btn-close { padding: 0; opacity: 1; }
.navbar .nav-link:focus-visible, .navbar .navbar-toggler:focus-visible {
  outline: 3px solid #874418;
  outline-offset: -2px;
}
</style>
