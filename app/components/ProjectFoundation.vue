<script setup lang="ts">
const qualityGates = [
  {
    description: 'Strict compiler options and full Vue template analysis.',
    title: 'Type safety',
  },
  {
    description: 'Fast static checks, deterministic formatting, and zero-warning CI.',
    title: 'Code quality',
  },
  {
    description: 'Component, accessibility, and cross-browser regression coverage.',
    title: 'Verification',
  },
] as const;
</script>

<template>
  <section class="project-foundation" aria-labelledby="project-title">
    <div class="project-foundation__intro">
      <p class="project-foundation__eyebrow">Foundation ready</p>
      <h1 id="project-title" class="project-foundation__title">Yandex Map</h1>
      <p class="project-foundation__summary">
        A strict, testable base for high-volume geospatial data and filtering. Map integrations and
        domain libraries will be added only when their contracts are defined.
      </p>
    </div>

    <ul class="project-foundation__gates" aria-label="Project quality gates">
      <li v-for="gate in qualityGates" :key="gate.title" class="project-foundation__gate">
        <h2 class="project-foundation__gate-title">{{ gate.title }}</h2>
        <p class="project-foundation__gate-description">{{ gate.description }}</p>
      </li>
    </ul>
  </section>
</template>
