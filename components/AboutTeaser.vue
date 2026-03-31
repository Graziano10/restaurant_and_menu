<template>
  <section class="py-28 bg-dark overflow-hidden">
    <div class="container mx-auto px-6 lg:px-12">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <!-- Images side -->
        <div class="relative">
          <!-- Main image -->
          <div class="relative z-10 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
              alt="Interno del Ristorante Belvedere"
              class="w-full h-[500px] object-cover"
              loading="lazy"
            />
          </div>
          <!-- Floating accent image -->
          <div class="absolute -bottom-8 -right-8 w-52 h-52 lg:w-64 lg:h-64 overflow-hidden border-4 border-dark z-20">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80"
              alt="Lo Chef al lavoro"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <!-- Gold accent lines -->
          <div class="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-gold/40 z-0" />
          <!-- Year badge -->
          <div class="absolute top-6 -right-4 z-30 bg-gold px-5 py-3 hidden lg:block">
            <span class="font-serif text-dark text-3xl font-bold block leading-none">1987</span>
            <span class="font-sans text-dark/70 text-[10px] tracking-luxury uppercase">Dal</span>
          </div>
        </div>

        <!-- Text side -->
        <div>
          <span class="section-label text-gold">La nostra storia</span>
          <h2 class="section-title text-cream mb-8">
            Un'eredità di<br />
            <span class="font-display italic font-normal text-gold">passione autentica</span>
          </h2>
          <div class="space-y-5 font-sans text-cream/60 leading-relaxed">
            <p>
              Fondato nel 1987 dalla famiglia Moretti nel cuore di Firenze, il Ristorante Belvedere
              è da quasi quattro decenni un tempio della cucina toscana d'eccellenza. Ogni piatto
              racconta una storia di territorio, di stagioni e di artigianato gastronomico.
            </p>
            <p>
              Sotto la guida dello Chef Edoardo Moretti, terza generazione della famiglia, la cucina
              del Belvedere esplora le radici più profonde della tradizione italiana reinterpretandole
              con tecnica contemporanea e ingredienti di assoluta qualità.
            </p>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-cream/10">
            <div v-for="stat in [{ n: '37+', l: 'Anni di storia' }, { n: '2', l: 'Stelle Michelin' }, { n: '850+', l: 'Etichette in cantina' }]" :key="stat.l" class="text-center">
              <span class="font-serif text-gold text-3xl block mb-1">{{ stat.n }}</span>
              <span class="font-sans text-cream/40 text-xs tracking-wide uppercase">{{ stat.l }}</span>
            </div>
          </div>

          <div class="mt-10">
            <NuxtLink to="/about" class="btn-outline-gold">
              Scopri la Nostra Storia
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
              </svg>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
