<template>
  <li>
    <span :class="['entity', node.type]">{{ node.label }}</span>
    <ul v-if="node.children" class="branches" role="list">
      <StructureNode v-for="(child, index) in node.children" :key="index" :node="child" />
    </ul>
  </li>
</template>

<script setup>
defineProps({ node: { type: Object, required: true } })
</script>

<style scoped>
li { position: relative; padding-block: .15rem; }
.branches { list-style: none; padding-left: 1.25rem; margin-left: .65rem; }
.branches > li::before, .branches > li::after {
  content: ''; position: absolute; left: -1.25rem; border-color: #86705f; border-style: solid;
}
.branches > li::before { top: -.15rem; height: 100%; border-width: 0 0 0 1px; }
.branches > li:last-child::before { height: 1.1rem; }
.branches > li::after { top: .95rem; width: 1.25rem; border-width: 1px 0 0; }
.entity { display: inline-block; padding: .12rem .55rem; border-radius: .35rem; color: #26231f; font-size: .9rem; }
.umbrella { background: #3f332b; color: white; font-weight: 650; }
.organisation { background: #ffdbb4; font-weight: 650; }
.affiliate { background: #ffecb0; font-weight: 600; }
.dojo { background: #e9edeb; }
.members { background: white; color: #514940; }
</style>
