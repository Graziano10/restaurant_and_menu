<script setup lang="ts">
useHead({ title: 'Chi Siamo — Ristorante Belvedere' })

const team = [
  {
    name: 'Edoardo Moretti',
    role: 'Executive Chef & Patron',
    bio: 'Terza generazione della famiglia Moretti, Edoardo ha affinato la sua arte nelle cucine di Alain Ducasse a Parigi e Ferran Adrià a Barcellona prima di tornare a Firenze per raccogliere l\'eredità paterna. La sua cucina è un dialogo continuo tra tradizione e innovazione.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80',
  },
  {
    name: 'Sofia Rinaldi',
    role: 'Pastry Chef',
    bio: 'Formatasi alla Cordon Bleu di Londra, Sofia porta nella pasticceria del Belvedere una creatività straordinaria e una tecnica impeccabile. I suoi dolci sono celebri per l\'equilibrio tra bellezza estetica e profondità di sapore.',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80',
  },
  {
    name: 'Marco Fabbri',
    role: 'Sommelier & Wine Director',
    bio: 'Master Sommelier con 15 anni di esperienza nelle più grandi cantine d\'Italia e del mondo, Marco guida una cantina di oltre 850 etichette con passione e competenza. La sua filosofia: il vino giusto al momento giusto.',
    image: 'https://images.unsplash.com/photo-1559526642-c3f001ea68ee?w=600&q=80',
  },
]

const awards = [
  { year: 2024, icon: '⭐⭐', title: 'Due Stelle Michelin', body: 'Guida Michelin Italia' },
  { year: 2024, icon: '🍷', title: 'Tre Bicchieri', body: 'Gambero Rosso' },
  { year: 2023, icon: '🏆', title: 'Miglior Ristorante Toscana', body: 'L\'Espresso Ristoranti d\'Italia' },
  { year: 2022, icon: '👨‍🍳', title: 'Chef dell\'Anno', body: 'Identità Golose' },
  { year: 2021, icon: '🌿', title: 'Green Star Michelin', body: 'Cucina Sostenibile' },
  { year: 2020, icon: '🌍', title: 'Top 50 World\'s Best', body: 'La Liste World Restaurants' },
]

const timeline = [
  { year: '1987', title: 'La Fondazione', desc: 'Gianfranco Moretti apre il Ristorante Belvedere in Via della Vigna Nuova, Firenze. Dodici coperti, una lista vini di trenta etichette e una cucina ispirata alla tradizione toscana più autentica.' },
  { year: '1995', title: 'La Prima Stella', desc: 'Il duro lavoro viene riconosciuto dalla Guida Michelin con la prima stella. Il Belvedere inizia a essere frequentato da ospiti internazionali e si afferma come punto di riferimento della gastronomia fiorentina.' },
  { year: '2008', title: 'Il Passaggio del Testimone', desc: 'Edoardo Moretti, figlio di Gianfranco, torna da Parigi e Barcellona per assumere le redini della cucina. Inizia una fase di evoluzione profonda, mantenendo l\'anima toscana ma aprendo nuovi orizzonti creativi.' },
  { year: '2019', title: 'La Seconda Stella', desc: 'Coronamento di un percorso artistico unico: la Guida Michelin assegna la seconda stella al Belvedere. Un riconoscimento che conferma il posto del ristorante tra le eccellenze gastronomiche italiane.' },
  { year: '2021', title: 'Green Star', desc: 'Il progetto di sostenibilità — con l\'orto biologico, i fornitori locali e la riduzione degli sprechi — viene premiato con la Green Star Michelin. L\'impegno verso una cucina etica e responsabile.' },
  { year: 'Oggi', title: 'L\'Eccellenza Continua', desc: 'Il Ristorante Belvedere è oggi una delle tavole più celebrate d\'Italia. Due stelle Michelin, tre bicchieri Gambero Rosso e un team straordinario che ogni giorno rende indimenticabile l\'esperienza dei nostri ospiti.' },
]
</script>

<template>
  <div>
    <!-- Page Hero -->
    <div class="page-hero pt-24 pb-20 min-h-[55vh]">
      <div
        class="absolute inset-0 bg-cover bg-center opacity-25"
        style="background-image: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=60')"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-dark via-dark/70 to-dark" />
      <div class="relative z-10 container mx-auto px-6 lg:px-12 text-center">
        <span class="section-label text-gold block text-center">Dal 1987</span>
        <h1 class="font-serif text-cream text-5xl md:text-7xl mb-6">Chi Siamo</h1>
        <div class="flex items-center justify-center gap-4">
          <div class="h-px w-16 bg-gold/30" />
          <svg class="w-3 h-3 text-gold fill-current" viewBox="0 0 24 24">
            <path d="M12 0l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z" />
          </svg>
          <div class="h-px w-16 bg-gold/30" />
        </div>
        <p class="font-display italic text-cream/50 text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
          Una storia di famiglia, passione e dedizione all'eccellenza gastronomica italiana
        </p>
      </div>
    </div>

    <!-- Intro section -->
    <section class="py-24 bg-cream">
      <div class="container mx-auto px-6 lg:px-12 max-w-4xl text-center">
        <span class="section-label text-gold block text-center">La nostra filosofia</span>
        <h2 class="section-title text-dark mb-8">Cucina come <span class="font-display italic font-normal text-burgundy">atto d'amore</span></h2>
        <div class="space-y-5 font-sans text-charcoal/65 text-base leading-relaxed max-w-2xl mx-auto">
          <p>
            Crediamo che la grande cucina non si faccia solo con ingredienti eccellenti e tecnica raffinata —
            si fa con rispetto per il territorio, attenzione per i produttori, cura per gli ospiti
            e una profonda onestà intellettuale verso la tradizione.
          </p>
          <p>
            Ogni piatto che esce dalla nostra cucina racconta una storia: del terroir toscano,
            delle stagioni che cambiano, dei piccoli produttori che coltiviamo come amici.
            È una cucina radicata, identitaria, ma capace di sorprendere.
          </p>
        </div>
      </div>
    </section>

    <!-- Timeline -->
    <section class="py-24 bg-dark">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="text-center mb-16">
          <span class="section-label text-gold block text-center">La nostra storia</span>
          <h2 class="section-title text-cream">Quasi Quarant'anni <br><span class="font-display italic font-normal text-gold">di Passione</span></h2>
        </div>

        <div class="max-w-3xl mx-auto">
          <div
            v-for="(event, index) in timeline"
            :key="event.year"
            class="relative flex gap-8 pb-12 last:pb-0"
          >
            <!-- Line -->
            <div class="flex flex-col items-center">
              <div class="w-px flex-1 bg-gold/20 -mt-2 first:mt-0" :class="{ invisible: index === 0 }" />
              <div class="w-3 h-3 rounded-full border-2 border-gold bg-dark shrink-0 my-1" />
              <div class="w-px flex-1 bg-gold/20" :class="{ invisible: index === timeline.length - 1 }" />
            </div>
            <!-- Content -->
            <div class="pb-2 flex-1">
              <span class="font-display italic text-gold text-lg block mb-1">{{ event.year }}</span>
              <h3 class="font-serif text-cream text-xl mb-3">{{ event.title }}</h3>
              <p class="font-sans text-cream/50 text-sm leading-relaxed">{{ event.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section id="team" class="py-24 bg-cream">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="text-center mb-16">
          <span class="section-label text-gold block text-center">Le persone</span>
          <h2 class="section-title text-dark">Il Nostro <span class="font-display italic font-normal text-burgundy">Team</span></h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          <div v-for="(member, index) in team" :key="member.name" class="text-center group" :class="{ 'md:mt-8': index === 1 }">
            <div class="relative w-48 h-48 mx-auto mb-6 overflow-hidden">
              <img
                :src="member.image"
                :alt="member.name"
                class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                loading="lazy"
              />
              <!-- Gold frame -->
              <div class="absolute inset-0 border border-gold/0 group-hover:border-gold/40 transition-all duration-500" />
            </div>
            <h3 class="font-serif text-dark text-xl mb-1">{{ member.name }}</h3>
            <span class="font-sans text-xs tracking-luxury uppercase text-gold block mb-4">{{ member.role }}</span>
            <p class="font-sans text-sm text-charcoal/60 leading-relaxed">{{ member.bio }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Awards -->
    <section id="awards" class="py-24 bg-dark">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="text-center mb-16">
          <span class="section-label text-gold block text-center">Riconoscimenti</span>
          <h2 class="section-title text-cream">Premi & <span class="font-display italic font-normal text-gold">Onorificenze</span></h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
          <div
            v-for="award in awards"
            :key="award.title"
            class="border border-gold/10 p-6 hover:border-gold/30 transition-colors duration-300 group"
          >
            <div class="text-3xl mb-4">{{ award.icon }}</div>
            <span class="font-sans text-xs tracking-luxury uppercase text-gold/50 block mb-2">{{ award.year }}</span>
            <h3 class="font-serif text-cream text-lg mb-1 group-hover:text-gold transition-colors duration-300">{{ award.title }}</h3>
            <p class="font-sans text-xs text-cream/40">{{ award.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <ReservationCta />
  </div>
</template>
