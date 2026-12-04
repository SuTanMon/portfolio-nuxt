<script setup lang="ts">
useHead({ title: 'Home' })

useSeoMeta({
  description: 'Portfolio of John Kirby Soliven, a BSIT student from the Philippines learning web development.',
  ogTitle: 'John Kirby Soliven | Portfolio',
  ogDescription: 'BSIT student and aspiring web developer.',
  ogType: 'website',
  twitterCard: 'summary',
})

useScrollSpy(sections.map((s) => s.id))
</script>

<template>
  <div>
    <SectionHome />
    <SectionAbout />
    <SectionTechStack />
    <SectionProjects />
    <SectionCertifications />
    <SectionContact />
  </div>
</template>
