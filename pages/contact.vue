<script setup lang="ts">
import type { Reservation } from '~/types'

useHead({ title: 'Prenota un Tavolo — Ristorante Belvedere' })

const form = ref<Reservation>({
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: 2,
  occasion: '',
  specialRequests: '',
})

const submitted = ref(false)
const loading = ref(false)

const availableTimes = ['12:30', '13:00', '13:30', '19:30', '20:00', '20:30', '21:00', '21:30']
const occasions = ['Nessuna', 'Compleanno', 'Anniversario', 'Proposta di matrimonio', 'Cena di lavoro', 'Altro']

const minDate = computed(() => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
})

async function submitReservation() {
  loading.value = true
  await new Promise((r) => setTimeout(r, 1200))
  loading.value = false
  submitted.value = true
}

function resetForm() {
  submitted.value = false
  form.value = { name: '', email: '', phone: '', date: '', time: '', guests: 2, occasion: '', specialRequests: '' }
}
</script>

<template>
  <div>
    <!-- Page Hero -->
    <div class="page-hero pt-24 pb-20 min-h-[40vh]">
      <div
        class="absolute inset-0 bg-cover bg-center opacity-15"
        style="background-image: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=60')"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-dark via-dark/80 to-dark" />
      <div class="relative z-10 container mx-auto px-6 lg:px-12 text-center">
        <span class="section-label text-gold block text-center">Riserva il tuo momento</span>
        <h1 class="font-serif text-cream text-5xl md:text-6xl mb-6">Prenota un Tavolo</h1>
        <div class="flex items-center justify-center gap-4">
          <div class="h-px w-16 bg-gold/30" />
          <svg class="w-3 h-3 text-gold fill-current" viewBox="0 0 24 24">
            <path d="M12 0l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z" />
          </svg>
          <div class="h-px w-16 bg-gold/30" />
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="bg-cream py-20" id="info">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">

          <!-- Reservation Form -->
          <div class="lg:col-span-3">
            <div class="mb-10">
              <span class="section-label text-gold">Reservation</span>
              <h2 class="section-title text-dark">Prenota <span class="font-display italic font-normal text-burgundy">Online</span></h2>
            </div>

            <!-- Success State -->
            <Transition name="fade" mode="out-in">
              <div v-if="submitted" class="bg-dark p-10 text-center relative overflow-hidden">
                <div class="absolute top-4 left-4 w-8 h-8 border-l border-t border-gold/30" />
                <div class="absolute top-4 right-4 w-8 h-8 border-r border-t border-gold/30" />
                <div class="absolute bottom-4 left-4 w-8 h-8 border-l border-b border-gold/30" />
                <div class="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-gold/30" />
                <div class="text-5xl mb-4">✦</div>
                <h3 class="font-serif text-gold text-2xl mb-3">Prenotazione Ricevuta</h3>
                <p class="font-display italic text-cream/60 text-lg mb-2">
                  Grazie, {{ form.name.split(' ')[0] }}!
                </p>
                <p class="font-sans text-cream/50 text-sm mb-8 max-w-sm mx-auto leading-relaxed">
                  Abbiamo ricevuto la tua richiesta per il {{ form.date }} alle {{ form.time }}
                  per {{ form.guests }} {{ form.guests === 1 ? 'persona' : 'persone' }}.
                  Riceverai una conferma via email entro 2 ore.
                </p>
                <button class="btn-outline-gold" @click="resetForm">
                  Effettua un'altra prenotazione
                </button>
              </div>

              <!-- Form -->
              <form v-else class="space-y-8" @submit.prevent="submitReservation">
                <!-- Personal info -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label class="font-sans text-[10px] tracking-luxury uppercase text-charcoal/50 block mb-2">Nome e Cognome *</label>
                    <input
                      v-model="form.name"
                      type="text"
                      required
                      placeholder="Mario Rossi"
                      class="input-elegant"
                    />
                  </div>
                  <div>
                    <label class="font-sans text-[10px] tracking-luxury uppercase text-charcoal/50 block mb-2">Email *</label>
                    <input
                      v-model="form.email"
                      type="email"
                      required
                      placeholder="mario@esempio.it"
                      class="input-elegant"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label class="font-sans text-[10px] tracking-luxury uppercase text-charcoal/50 block mb-2">Telefono *</label>
                    <input
                      v-model="form.phone"
                      type="tel"
                      required
                      placeholder="+39 333 123 4567"
                      class="input-elegant"
                    />
                  </div>
                  <div>
                    <label class="font-sans text-[10px] tracking-luxury uppercase text-charcoal/50 block mb-2">Numero di Persone *</label>
                    <select v-model="form.guests" required class="input-elegant cursor-pointer">
                      <option v-for="n in 12" :key="n" :value="n">
                        {{ n }} {{ n === 1 ? 'persona' : 'persone' }}
                      </option>
                    </select>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label class="font-sans text-[10px] tracking-luxury uppercase text-charcoal/50 block mb-2">Data *</label>
                    <input
                      v-model="form.date"
                      type="date"
                      required
                      :min="minDate"
                      class="input-elegant"
                    />
                  </div>
                  <div>
                    <label class="font-sans text-[10px] tracking-luxury uppercase text-charcoal/50 block mb-2">Orario *</label>
                    <select v-model="form.time" required class="input-elegant cursor-pointer">
                      <option value="" disabled>Seleziona orario</option>
                      <option v-for="t in availableTimes" :key="t" :value="t">{{ t }}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="font-sans text-[10px] tracking-luxury uppercase text-charcoal/50 block mb-2">Occasione Speciale</label>
                  <select v-model="form.occasion" class="input-elegant cursor-pointer">
                    <option v-for="occ in occasions" :key="occ" :value="occ">{{ occ }}</option>
                  </select>
                </div>

                <div>
                  <label class="font-sans text-[10px] tracking-luxury uppercase text-charcoal/50 block mb-2">Richieste Speciali</label>
                  <textarea
                    v-model="form.specialRequests"
                    rows="3"
                    placeholder="Allergie, intolleranze, preferenze particolari, richieste speciali..."
                    class="input-elegant resize-none"
                  />
                </div>

                <button
                  type="submit"
                  :disabled="loading"
                  class="btn-gold w-full justify-center"
                >
                  <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                  {{ loading ? 'Invio in corso...' : 'Conferma Prenotazione' }}
                </button>
              </form>
            </Transition>
          </div>

          <!-- Info sidebar -->
          <div class="lg:col-span-2 space-y-10">
            <!-- Contact info -->
            <div>
              <span class="section-label text-gold">Informazioni</span>
              <h3 class="font-serif text-dark text-2xl mb-6">Come Contattarci</h3>

              <div class="space-y-6">
                <div class="flex gap-4">
                  <div class="w-8 h-8 border border-gold/30 flex items-center justify-center shrink-0 mt-0.5">
                    <svg class="w-3.5 h-3.5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <p class="font-sans text-xs tracking-wide uppercase text-charcoal/40 mb-1">Indirizzo</p>
                    <p class="font-sans text-sm text-charcoal/70 leading-relaxed">
                      Via della Vigna Nuova, 87<br />50123 Firenze FI, Italia
                    </p>
                  </div>
                </div>

                <div class="flex gap-4">
                  <div class="w-8 h-8 border border-gold/30 flex items-center justify-center shrink-0">
                    <svg class="w-3.5 h-3.5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <p class="font-sans text-xs tracking-wide uppercase text-charcoal/40 mb-1">Telefono</p>
                    <a href="tel:+390551234567" class="font-sans text-sm text-charcoal/70 hover:text-gold transition-colors">+39 055 123 4567</a>
                  </div>
                </div>

                <div class="flex gap-4">
                  <div class="w-8 h-8 border border-gold/30 flex items-center justify-center shrink-0">
                    <svg class="w-3.5 h-3.5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <p class="font-sans text-xs tracking-wide uppercase text-charcoal/40 mb-1">Email</p>
                    <a href="mailto:info@ristorantebelvedere.it" class="font-sans text-sm text-charcoal/70 hover:text-gold transition-colors">
                      info@ristorantebelvedere.it
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <!-- Hours -->
            <div class="border-t border-cream-dark pt-8">
              <h3 class="font-serif text-dark text-xl mb-5">Orari di Apertura</h3>
              <div class="space-y-3">
                <div
                  v-for="day in [
                    { days: 'Martedì — Venerdì', lunch: '12:30 - 15:00', dinner: '19:30 - 23:00' },
                    { days: 'Sabato & Domenica', lunch: '12:30 - 15:30', dinner: '19:00 - 23:30' },
                  ]"
                  :key="day.days"
                  class="flex items-start justify-between gap-4 pb-3 border-b border-cream-dark"
                >
                  <span class="font-sans text-xs text-charcoal/60">{{ day.days }}</span>
                  <div class="text-right">
                    <span class="font-sans text-xs text-charcoal/70 block">{{ day.lunch }}</span>
                    <span class="font-sans text-xs text-charcoal/70 block">{{ day.dinner }}</span>
                  </div>
                </div>
                <div class="flex items-center justify-between pt-1">
                  <span class="font-sans text-xs text-charcoal/40">Lunedì</span>
                  <span class="font-sans text-xs text-burgundy/70 italic">Chiuso</span>
                </div>
              </div>
            </div>

            <!-- Map placeholder -->
            <div class="border-t border-cream-dark pt-8">
              <h3 class="font-serif text-dark text-xl mb-4">Come Raggiungerci</h3>
              <div class="aspect-[4/3] bg-cream-dark overflow-hidden relative">
                <div class="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center p-6">
                  <svg class="w-10 h-10 text-gold/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <p class="font-display italic text-charcoal/40 text-sm">
                    Via della Vigna Nuova, 87<br />50123 Firenze
                  </p>
                  <p class="font-sans text-[11px] text-charcoal/30 mt-1">
                    A 5 min a piedi da Santa Maria Novella<br />
                    Parcheggio: Oltrarno (500m)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
