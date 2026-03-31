<script setup lang="ts">
import { ref, onMounted } from 'vue'

const visible = ref(false)
onMounted(() => {
  setTimeout(() => (visible.value = true), 100)
})
</script>

<template>
  <section class="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
    <!-- Background Image -->
    <div
      class="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-[10s] ease-out"
      :class="{ 'scale-100': visible }"
      style="background-image: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85')"
    />

    <!-- Layered overlays -->
    <div class="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/50 to-dark/85" />
    <div class="absolute inset-0 bg-gradient-to-r from-dark/40 via-transparent to-dark/40" />

    <!-- Decorative corner elements -->
    <div class="absolute top-24 left-8 md:left-16 w-20 h-20 border-l border-t border-gold/30" />
    <div class="absolute top-24 right-8 md:right-16 w-20 h-20 border-r border-t border-gold/30" />
    <div class="absolute bottom-20 left-8 md:left-16 w-20 h-20 border-l border-b border-gold/30" />
    <div class="absolute bottom-20 right-8 md:right-16 w-20 h-20 border-r border-b border-gold/30" />

    <!-- Content -->
    <div class="relative z-10 text-center px-6 max-w-5xl mx-auto">
      <!-- Pre-title label -->
      <div
        class="transition-all duration-700 delay-200"
        :class="visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <span class="font-sans text-xs tracking-luxury uppercase text-gold/80 block mb-6">
          Firenze · Dal 1987
        </span>
      </div>

      <!-- Decorative line -->
      <div
        class="flex items-center justify-center gap-4 mb-8 transition-all duration-700 delay-300"
        :class="visible ? 'opacity-100' : 'opacity-0'"
      >
        <div class="h-px bg-gold/40 transition-all duration-1000 delay-500" :class="visible ? 'w-20' : 'w-0'" />
        <svg class="w-3 h-3 text-gold fill-current" viewBox="0 0 24 24">
          <path d="M12 0l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z" />
        </svg>
        <div class="h-px bg-gold/40 transition-all duration-1000 delay-500" :class="visible ? 'w-20' : 'w-0'" />
      </div>

      <!-- Main Title -->
      <div
        class="transition-all duration-700 delay-[400ms]"
        :class="visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
      >
        <h1 class="font-serif text-cream leading-none mb-2">
          <span class="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight">
            Belvedere
          </span>
        </h1>
        <p class="font-display italic text-gold text-2xl sm:text-3xl md:text-4xl tracking-wide mt-2">
          Ristorante
        </p>
      </div>

      <!-- Tagline -->
      <div
        class="transition-all duration-700 delay-500"
        :class="visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <p class="font-display italic text-cream/60 text-xl md:text-2xl mt-8 max-w-xl mx-auto leading-relaxed">
          Dove la tradizione toscana incontra l'eccellenza contemporanea
        </p>
      </div>

      <!-- CTAs -->
      <div
        class="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 transition-all duration-700 delay-[600ms]"
        :class="visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      >
        <NuxtLink to="/menu" class="btn-gold">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
          Esplora il Menù
        </NuxtLink>
        <NuxtLink to="/contact" class="btn-outline-cream">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
          </svg>
          Prenota Ora
        </NuxtLink>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div
      class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 delay-700"
      :class="visible ? 'opacity-100' : 'opacity-0'"
    >
      <span class="font-sans text-[10px] tracking-luxury uppercase text-cream/30">Scorri</span>
      <div class="w-px h-12 bg-gradient-to-b from-gold/60 to-transparent animate-pulse" />
    </div>
  </section>
</template>
