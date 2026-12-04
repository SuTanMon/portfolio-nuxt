<script setup>
const isNight = useState('isNight', () => false)
const active = useActiveSection()
</script>

<template>
  <nav class="sticky top-0 z-20 bg-base-100/80 backdrop-blur">
    <div class="navbar mx-auto max-w-6xl flex-wrap px-5">
      <div class="flex-1">
        <a href="/#home" class="text-xl font-black text-primary" @click.prevent="scrollToSection('home')">JK.</a>
      </div>
      <ul class="menu menu-horizontal font-bold">
        <li v-for="s in sections" :key="s.id">
          <a
            :href="`/#${s.id}`"
            :aria-label="s.label"
            :aria-current="active === s.id ? 'true' : undefined"
            :class="{ 'text-primary': active === s.id }"
            @click.prevent="scrollToSection(s.id)"
          >
            <Icon :name="s.icon" />
            <span class="hidden sm:inline">{{ s.label }}</span>
          </a>
        </li>
        <li>
          <button aria-label="Toggle day and night" @click="isNight = !isNight">
            <Icon :name="isNight ? 'lucide:sun' : 'lucide:moon'" />
          </button>
        </li>
      </ul>
    </div>
  </nav>
</template>
