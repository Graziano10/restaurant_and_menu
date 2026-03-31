<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const mobileOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menù' },
  { to: '/about', label: 'Chi Siamo' },
  { to: '/contact', label: 'Contatti' },
]

const handleScroll = () => {
  scrolled.value = window.scrollY > 60
}

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
      scrolled
        ? 'bg-dark/95 backdrop-blur-md py-3 shadow-2xl shadow-dark/50'
        : 'bg-transparent py-6',
    ]"
  >
    <div class="container mx-auto px-6 lg:px-12 flex items-center justify-between">
      <!-- Logo -->
      <NuxtLink to="/" class="flex flex-col leading-none group" @click="mobileOpen = false">
        <span
          class="font-display italic text-gold text-2xl tracking-wide group-hover:text-gold-light transition-colors duration-300"
        >
          Ristorante
        </span>
        <span
          class="font-serif text-cream text-sm tracking-[0.4em] uppercase -mt-0.5 group-hover:tracking-[0.5em] transition-all duration-500"
        >
          Belvedere
        </span>
      </NuxtLink>

      <!-- Desktop Nav -->
      <div class="hidden md:flex items-center gap-10">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="relative font-sans text-xs tracking-luxury uppercase text-cream/70 hover:text-gold transition-colors duration-300 group"
        >
          {{ link.label }}
          <span
            class="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300"
          />
        </NuxtLink>
      </div>

      <!-- CTA + Mobile Toggle -->
      <div class="flex items-center gap-4">
        <NuxtLink to="/contact" class="hidden md:inline-flex btn-outline-gold text-[10px] py-2.5 px-6">
          Prenota un Tavolo
        </NuxtLink>

        <!-- Mobile Hamburger -->
        <button
          class="md:hidden text-cream p-1"
          :aria-label="mobileOpen ? 'Chiudi menu' : 'Apri menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              v-if="!mobileOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="mobileOpen"
        class="md:hidden bg-dark/97 backdrop-blur-md border-t border-gold/10"
      >
        <div class="container mx-auto px-6 py-8 flex flex-col gap-6">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="font-sans text-sm tracking-luxury uppercase text-cream/70 hover:text-gold transition-colors duration-300 py-2"
            @click="mobileOpen = false"
          >
            {{ link.label }}
          </NuxtLink>
          <div class="pt-2 border-t border-gold/10">
            <NuxtLink
              to="/contact"
              class="btn-gold text-[10px] py-3"
              @click="mobileOpen = false"
            >
              Prenota un Tavolo
            </NuxtLink>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>
