<template>
  <div>
    <NavBar />
    <main id="main" role="main" tabindex="-1">
      <router-view />
    </main>

    <footer class="footer" role="contentinfo">
      <div class="container">
        <div class="footer-main">
          <div class="footer-brand">
            <p class="h5">AikidoDigital</p>
            <p>Membership management software for Aikido and martial arts organisations.</p>
          </div>
          <nav class="footer-groups" aria-label="Footer navigation">
            <div>
              <h2 class="h5">Product</h2>
              <ul>
                <li v-for="link in productLinks" :key="link.hash">
                  <router-link :to="'/features' + link.hash"
                    :aria-current="featuresCurrent === link.hash ? (link.hash ? 'location' : 'page') : null">
                    {{ link.label }}
                  </router-link>
                </li>
              </ul>
            </div>
            <div>
              <h2 class="h5">Company</h2>
              <ul>
                <li><router-link to="/about">About AikidoDigital</router-link></li>
                <li><router-link to="/whats-new">What’s New</router-link></li>
                <li v-if="hasPublishedResources"><router-link to="/resources">Resources</router-link></li>
                <li><router-link to="/security-data-protection">Security &amp; Data Protection</router-link></li>
                <li><router-link to="/contact">Contact</router-link></li>
              </ul>
            </div>
          </nav>
        </div>
        <div class="footer-legal">
          <p>&copy; 2026 Aikido Digital Limited. All rights reserved.</p>
          <div class="footer-policies">
            <router-link to="/privacy-policy">Privacy Policy</router-link>
            <router-link to="/sub-processors">Sub-Processors</router-link>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import { hasPublishedResources } from './content/articles.mjs'

const productLinks = [
  { hash: '', label: 'All features' },
  { hash: '#membership-management', label: 'Members and renewals' },
  { hash: '#grading-management', label: 'Grading' },
  { hash: '#attendance', label: 'Attendance' },
  { hash: '#reporting', label: 'Reporting' },
  { hash: '#organisation-management', label: 'Organisation structure' }
]
const route = useRoute()
const mounted = ref(false)
onMounted(() => { mounted.value = true })

// URL fragments are available in the browser only, after the pre-rendered page hydrates.
const featuresCurrent = computed(() => {
  if (route.meta.path === '/features') return mounted.value ? route.hash : ''
  return null
})
</script>

<style>
/* Skip to main content link - hidden by default, visible on focus */
.skip-link {
  position: absolute;
  top: 0;
  transform: translateY(-150%);
  left: 0;
  background: #000;
  color: #fff;
  padding: 8px 16px;
  text-decoration: none;
  z-index: 10000;
  font-weight: 600;
}

.skip-link:focus {
  transform: translateY(0);
  outline: 3px solid #f27d2a;
  outline-offset: 2px;
}

/* Global focus styles for accessibility */
a:focus {
  outline: 3px solid #f27d2a;
  outline-offset: 2px;
}

button:focus {
  outline: 3px solid #f27d2a;
  outline-offset: 2px;
}

/* keep small overrides local but major theme in theme.css */
body { padding-top: 70px; }
</style>
