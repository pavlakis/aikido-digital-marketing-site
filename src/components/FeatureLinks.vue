<template>
  <nav class="feature-jumps" aria-label="Feature shortcuts">
    <span>Jump to</span>
    <ul role="list">
      <li v-for="feature in features" :key="feature.slug">
        <router-link :to="'/features#' + feature.slug">{{ feature.shortLabel }}</router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { features } from '../content/features.mjs'
</script>

<style scoped>
.feature-jumps, .feature-jumps ul { display: flex; flex-wrap: wrap; align-items: baseline; gap: .2rem 1.25rem; }
.feature-jumps { margin-bottom: 1.5rem; padding-block: .75rem; border-block: 1px solid #d6c9bb; }
.feature-jumps span { font-weight: 700; }
.feature-jumps ul { padding: 0; margin: 0; list-style: none; }
.feature-jumps a { display: inline-block; padding-block: .35rem; }
</style>
