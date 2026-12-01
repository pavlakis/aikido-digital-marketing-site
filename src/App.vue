<template>
  <div>
    <NavBar />
    <main id="main" role="main" tabindex="-1">
      <router-view />
    </main>

    <footer class="footer" role="contentinfo">
      <div class="container text-center">
        <h2 class="h5 mb-2">AikidoDigital</h2>
        <p class="mb-5">Membership management software for Aikido and martial arts organisations.</p>
        <nav aria-label="Footer navigation" class="row g-4">
          <div class="col-sm-4"><h2 class="h5">Product</h2><ul class="list-unstyled"><li><router-link to="/features">All Features</router-link></li><li v-for="feature in features" :key="feature.slug"><router-link :to="'/features#' + feature.slug">{{ feature.title }}</router-link></li></ul></div>
          <div class="col-sm-4"><h2 class="h5">Reading</h2><ul class="list-unstyled"><li v-if="hasPublishedResources"><router-link to="/resources">Resources</router-link></li><li><router-link to="/whats-new">What’s New</router-link></li></ul></div>
          <div class="col-sm-4"><h2 class="h5">Company</h2><ul class="list-unstyled"><li><router-link to="/about">About AikidoDigital</router-link></li><li><router-link to="/security-data-protection">Security &amp; Data Protection</router-link></li><li><router-link to="/contact">Contact</router-link></li></ul></div>
        </nav>
        <hr class="my-4" style="border-color: #444;">
        <p class="mb-1">&copy; 2026 Aikido Digital Limited. All rights reserved.</p>
        <div>
          <router-link to="/privacy-policy" class="footer-link">Privacy Policy</router-link>
          <span class="footer-sep" aria-hidden="true"> · </span>
          <router-link to="/sub-processors" class="footer-link">Sub-Processors</router-link>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'
import { hasPublishedResources } from './content/articles.mjs'
import { features } from './content/features.mjs'
export default {
  components: { NavBar },
  setup() { return { features, hasPublishedResources } }
}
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
