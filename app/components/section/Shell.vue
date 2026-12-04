<script setup lang="ts">
defineProps<{ id: string }>()
</script>

<template>
  <!-- full height slot, card on the right so 3D objects stays visible on the left -->
  <section :id="id" class="flex min-h-screen scroll-mt-20 items-center py-24">
    <div class="pointer-events-auto ml-auto w-full max-w-md bg-base-100/90 p-5 pb-8">
      <slot />
    </div>
  </section>
</template>