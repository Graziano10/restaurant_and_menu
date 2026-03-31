<script setup lang="ts">
const { getFeaturedItems } = useMenu()
const featured = getFeaturedItems()
</script>

<template>
  <section class="py-28 bg-cream">
    <div class="container mx-auto px-6 lg:px-12">
      <!-- Section header -->
      <div class="text-center mb-20">
        <span class="section-label">I nostri capolavori</span>
        <h2 class="section-title text-dark">Piatti Firma</h2>
        <div class="divider-gold max-w-xs mx-auto">
          <svg class="w-3 h-3 text-gold fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M12 0l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z" />
          </svg>
        </div>
        <p class="font-display italic text-charcoal/60 text-lg max-w-xl mx-auto leading-relaxed">
          Creazioni esclusive dello Chef, dove la tradizione si trasforma in esperienza sensoriale
        </p>
      </div>

      <!-- Dishes grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        <article
          v-for="(dish, index) in featured"
          :key="dish.id"
          class="group card-hover"
          :class="{ 'md:mt-8': index === 1 }"
        >
          <!-- Image -->
          <div class="relative overflow-hidden bg-dark aspect-[4/3]">
            <img
              :src="dish.image"
              :alt="dish.name"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
              loading="lazy"
            />
            <!-- Firma badge -->
            <div class="absolute top-4 left-4">
              <span
                class="font-sans text-[10px] tracking-luxury uppercase bg-gold text-dark px-3 py-1.5 font-bold"
              >
                Firma
              </span>
            </div>
            <!-- Price overlay -->
            <div
              class="absolute bottom-0 right-0 bg-dark/90 px-4 py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
            >
              <span class="font-display text-gold text-xl">€{{ dish.price }}</span>
            </div>
          </div>

          <!-- Content -->
          <div class="bg-white p-6 border-b-2 border-gold/20 group-hover:border-gold transition-colors duration-300">
            <!-- Tags -->
            <div class="flex flex-wrap gap-1.5 mb-3">
              <span
                v-for="tag in dish.tags?.filter((t) => t !== 'firma')"
                :key="tag"
                class="font-sans text-[10px] tracking-wide uppercase px-2 py-0.5 border"
                :class="{
                  'border-emerald-200 text-emerald-600 bg-emerald-50': tag === 'vegetariano',
                  'border-green-200 text-green-600 bg-green-50': tag === 'vegano',
                  'border-amber-200 text-amber-600 bg-amber-50': tag === 'senza-glutine',
                }"
              >
                {{ tag }}
              </span>
            </div>

            <h3 class="font-serif text-xl text-dark mb-2 group-hover:text-burgundy transition-colors duration-300">
              {{ dish.name }}
            </h3>
            <p class="font-sans text-sm text-charcoal/60 leading-relaxed line-clamp-3">
              {{ dish.description }}
            </p>
          </div>
        </article>
      </div>

      <!-- CTA -->
      <div class="text-center mt-16">
        <NuxtLink to="/menu" class="btn-outline-gold">
          Scopri il Menù Completo
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
