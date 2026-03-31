<script setup lang="ts">
const currentYear = new Date().getFullYear()

const footerLinks = {
  restaurant: [
    { label: 'La Nostra Storia', to: '/about' },
    { label: 'Il Menù', to: '/menu' },
    { label: 'Il Team', to: '/about#team' },
    { label: 'Premi & Riconoscimenti', to: '/about#awards' },
  ],
  practical: [
    { label: 'Prenota un Tavolo', to: '/contact' },
    { label: 'Orari & Posizione', to: '/contact#info' },
    { label: 'Carta dei Vini', to: '/menu#vini' },
    { label: 'Events & Degustazioni', to: '/contact' },
  ],
}

const socials = [
  { name: 'Instagram', href: '#', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
  { name: 'Facebook', href: '#', icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
]
</script>

<template>
  <footer class="bg-dark text-cream">
    <!-- Top border -->
    <div class="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

    <div class="container mx-auto px-6 lg:px-12 py-20">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
        <!-- Brand -->
        <div class="lg:col-span-1">
          <div class="mb-6">
            <span class="font-display italic text-gold text-2xl tracking-wide block">Ristorante</span>
            <span class="font-serif text-cream/80 text-sm tracking-[0.4em] uppercase">Belvedere</span>
          </div>
          <p class="font-display italic text-cream/50 text-lg leading-relaxed mb-6">
            "L'arte si trova nel cuore di ogni piatto che serviamo."
          </p>
          <div class="flex items-center gap-3">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.href"
              :aria-label="social.name"
              class="w-9 h-9 border border-cream/20 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300 group"
            >
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path :d="social.icon" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Il Ristorante -->
        <div>
          <h4 class="font-sans text-xs tracking-luxury uppercase text-gold/80 mb-6">Il Ristorante</h4>
          <ul class="space-y-3">
            <li v-for="link in footerLinks.restaurant" :key="link.label">
              <NuxtLink
                :to="link.to"
                class="font-sans text-sm text-cream/50 hover:text-gold transition-colors duration-300"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Informazioni -->
        <div>
          <h4 class="font-sans text-xs tracking-luxury uppercase text-gold/80 mb-6">Informazioni</h4>
          <ul class="space-y-3">
            <li v-for="link in footerLinks.practical" :key="link.label">
              <NuxtLink
                :to="link.to"
                class="font-sans text-sm text-cream/50 hover:text-gold transition-colors duration-300"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contatti -->
        <div>
          <h4 class="font-sans text-xs tracking-luxury uppercase text-gold/80 mb-6">Dove Trovarci</h4>
          <div class="space-y-4 text-sm font-sans text-cream/50">
            <p class="leading-relaxed">
              Via della Vigna Nuova, 87<br />
              50123 Firenze, Toscana
            </p>
            <div class="space-y-1">
              <p>
                <a href="tel:+390551234567" class="hover:text-gold transition-colors duration-300">
                  +39 055 123 4567
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@ristorantebelvedere.it"
                  class="hover:text-gold transition-colors duration-300"
                >
                  info@ristorantebelvedere.it
                </a>
              </p>
            </div>
            <div class="space-y-1 pt-2 border-t border-cream/10">
              <p><span class="text-cream/30">Pranzo</span> 12:30 — 15:00</p>
              <p><span class="text-cream/30">Cena</span> 19:30 — 23:00</p>
              <p class="text-cream/30 text-xs mt-1">Chiuso il lunedì</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Disclaimer -->
    <div class="border-t border-cream/5">
      <div class="container mx-auto px-6 lg:px-12 py-5">
        <p class="font-sans text-[11px] text-cream/25 text-center leading-relaxed max-w-2xl mx-auto">
          <span class="text-cream/40 font-medium tracking-wide uppercase text-[10px]">Sito Dimostrativo</span><br />
          Ristorante Belvedere è un progetto fittizio creato esclusivamente a scopo illustrativo e di portfolio.
          Nomi, indirizzi, contatti e contenuti presenti in questo sito sono inventati e non corrispondono ad alcuna realtà esistente.
        </p>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-cream/5">
      <div class="container mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p class="font-sans text-xs text-cream/25">
          © {{ currentYear }} Ristorante Belvedere — Tutti i diritti riservati
        </p>
        <p class="font-display italic text-cream/20 text-sm">
          Fatto con passione in Toscana
        </p>
      </div>
    </div>
  </footer>
</template>
