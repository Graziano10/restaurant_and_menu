<template>
  <section class="py-28 bg-cream-dark">
    <div class="container mx-auto px-6 lg:px-12">
      <div class="max-w-4xl mx-auto bg-dark px-8 py-16 md:px-16 md:py-20 relative overflow-hidden">
        <!-- Decorative corners -->
        <div class="absolute top-6 left-6 w-12 h-12 border-l border-t border-gold/30" />
        <div class="absolute top-6 right-6 w-12 h-12 border-r border-t border-gold/30" />
        <div class="absolute bottom-6 left-6 w-12 h-12 border-l border-b border-gold/30" />
        <div class="absolute bottom-6 right-6 w-12 h-12 border-r border-b border-gold/30" />

        <!-- Background texture -->
        <div class="absolute inset-0 bg-gradient-radial from-burgundy/10 via-transparent to-transparent" />

        <div class="relative text-center">
          <span class="section-label text-gold">Un'esperienza indimenticabile</span>
          <h2 class="section-title text-cream mb-6">
            Prenota il Tuo<br />
            <span class="font-display italic font-normal text-gold">Tavolo</span>
          </h2>
          <p class="font-sans text-cream/50 text-sm leading-relaxed max-w-md mx-auto mb-10">
            Lasciati guidare in un viaggio culinario unico. Disponibile a pranzo e cena,
            per ogni occasione speciale o semplicemente per il piacere di una serata memorabile.
          </p>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
            <NuxtLink to="/contact" class="btn-gold">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
              Prenota Online
            </NuxtLink>
            <a href="tel:+390551234567" class="btn-outline-cream">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              +39 055 123 4567
            </a>
          </div>

          <!-- Hours info -->
          <div class="mt-12 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-center gap-8">
            <div v-for="info in [{ icon: '☀', label: 'Pranzo', hours: '12:30 — 15:00' }, { icon: '🌙', label: 'Cena', hours: '19:30 — 23:00' }, { icon: '📅', label: 'Riposo', hours: 'Lunedì' }]" :key="info.label" class="text-center">
              <span class="text-gold text-xl block mb-1">{{ info.icon }}</span>
              <span class="font-sans text-xs tracking-wide uppercase text-cream/30 block">{{ info.label }}</span>
              <span class="font-display italic text-cream/60 text-sm">{{ info.hours }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
