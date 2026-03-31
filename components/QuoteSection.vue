<template>
  <section
    class="relative py-36 bg-cover bg-center bg-fixed overflow-hidden"
    style="background-image: url('https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&q=75')"
  >
    <!-- Dark overlay -->
    <div class="absolute inset-0 bg-dark/80" />
    <!-- Gold tint -->
    <div class="absolute inset-0 bg-gradient-to-br from-burgundy/20 via-transparent to-dark/60" />

    <!-- Decorative lines -->
    <div class="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-px bg-gradient-to-r from-transparent to-gold/20" />
    <div class="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-px bg-gradient-to-l from-transparent to-gold/20" />

    <div class="relative z-10 container mx-auto px-6 lg:px-12 text-center max-w-4xl">
      <!-- Ornamental quote mark -->
      <div class="font-serif text-gold/20 text-[10rem] leading-none mb-0 -mb-12 select-none">"</div>

      <blockquote>
        <p class="font-display italic text-cream text-2xl md:text-3xl lg:text-4xl leading-relaxed">
          Cucinare è un atto d'amore. Ogni ingrediente ha una storia, ogni piatto ha un'anima.
          Noi non ci limitiamo a nutrire il corpo — vogliamo nutrire lo spirito.
        </p>
        <footer class="mt-10">
          <div class="flex items-center justify-center gap-4 mb-4">
            <div class="h-px w-12 bg-gold/40" />
            <svg class="w-3 h-3 text-gold fill-current" viewBox="0 0 24 24">
              <path d="M12 0l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z" />
            </svg>
            <div class="h-px w-12 bg-gold/40" />
          </div>
          <cite class="not-italic">
            <span class="font-serif text-gold text-lg block">Chef Edoardo Moretti</span>
            <span class="font-sans text-cream/40 text-xs tracking-luxury uppercase">Executive Chef & Patron</span>
          </cite>
        </footer>
      </blockquote>
    </div>
  </section>
</template>
