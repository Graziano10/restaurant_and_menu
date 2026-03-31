<script setup lang="ts">
import type { MenuCategoryId } from '~/types'

useHead({ title: 'Il Menù — Ristorante Belvedere' })

const { categories, getItemsByCategory } = useMenu()
const activeCategory = ref<MenuCategoryId>('antipasti')
const viewMode = ref<'grid' | 'list'>('list')

const currentItems = computed(() => getItemsByCategory(activeCategory.value))
const currentCategory = computed(() => categories.find((c) => c.id === activeCategory.value))

const hasImages = computed(() => currentItems.value.some((i) => i.image))

function setCategory(id: MenuCategoryId) {
  activeCategory.value = id
}
</script>

<template>
  <div>
    <!-- Page Hero -->
    <div class="page-hero bg-dark pt-24 pb-20 min-h-[45vh]">
      <div
        class="absolute inset-0 bg-cover bg-center opacity-20"
        style="background-image: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=60')"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-dark via-dark/60 to-dark" />

      <div class="relative z-10 container mx-auto px-6 lg:px-12 text-center">
        <span class="section-label text-gold block text-center">L'arte in ogni piatto</span>
        <h1 class="font-serif text-cream text-5xl md:text-7xl mb-6">Il Menù</h1>
        <div class="flex items-center justify-center gap-4">
          <div class="h-px w-16 bg-gold/30" />
          <svg class="w-3 h-3 text-gold fill-current" viewBox="0 0 24 24">
            <path d="M12 0l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z" />
          </svg>
          <div class="h-px w-16 bg-gold/30" />
        </div>
        <p class="font-display italic text-cream/50 text-lg mt-6 max-w-xl mx-auto">
          Tutti i prezzi sono espressi in euro e includono IVA. Gli allergeni sono disponibili su richiesta.
        </p>
      </div>
    </div>

    <!-- Sticky Category Tabs -->
    <div class="sticky top-[60px] z-40 bg-cream/95 backdrop-blur-sm border-b border-cream-dark shadow-sm">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="flex items-center gap-1 overflow-x-auto scrollbar-none py-1">
          <button
            v-for="cat in categories"
            :key="cat.id"
            class="shrink-0 font-sans text-xs tracking-wide uppercase px-5 py-3.5 transition-all duration-200 border-b-2 whitespace-nowrap"
            :class="
              activeCategory === cat.id
                ? 'border-gold text-gold font-bold'
                : 'border-transparent text-charcoal/50 hover:text-charcoal hover:border-charcoal/20'
            "
            @click="setCategory(cat.id)"
          >
            {{ cat.label }}
          </button>

          <!-- View mode toggle (only for categories with images) -->
          <div class="ml-auto shrink-0 flex items-center gap-1 pl-4 border-l border-cream-dark">
            <button
              class="p-2 transition-colors duration-200"
              :class="viewMode === 'list' ? 'text-gold' : 'text-charcoal/30 hover:text-charcoal'"
              aria-label="Vista lista"
              @click="viewMode = 'list'"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
            </button>
            <button
              v-if="hasImages"
              class="p-2 transition-colors duration-200"
              :class="viewMode === 'grid' ? 'text-gold' : 'text-charcoal/30 hover:text-charcoal'"
              aria-label="Vista griglia"
              @click="viewMode = 'grid'"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Menu Content -->
    <div class="min-h-screen bg-cream py-16">
      <div class="container mx-auto px-6 lg:px-12">
        <!-- Category header -->
        <Transition name="fade" mode="out-in">
          <div :key="activeCategory" class="mb-12">
            <div class="flex items-end justify-between gap-6 pb-6 border-b border-cream-dark">
              <div>
                <span class="font-sans text-xs tracking-luxury uppercase text-gold/70 block mb-2">
                  {{ currentCategory?.labelEn }}
                </span>
                <h2 class="font-serif text-4xl md:text-5xl text-dark">{{ currentCategory?.label }}</h2>
              </div>
              <p class="hidden md:block font-display italic text-charcoal/40 text-lg max-w-xs text-right leading-relaxed">
                {{ currentCategory?.description }}
              </p>
            </div>
          </div>
        </Transition>

        <!-- Items -->
        <Transition name="fade" mode="out-in">
          <div :key="activeCategory + viewMode">
            <!-- Grid view -->
            <div
              v-if="viewMode === 'grid' && hasImages"
              class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              <MenuItemCard
                v-for="item in currentItems"
                :key="item.id"
                :item="item"
                layout="grid"
              />
            </div>

            <!-- List view -->
            <div v-else class="max-w-3xl">
              <MenuItemCard
                v-for="item in currentItems"
                :key="item.id"
                :item="item"
                layout="list"
              />
            </div>
          </div>
        </Transition>

        <!-- Dietary legend -->
        <div class="mt-20 pt-10 border-t border-cream-dark">
          <h4 class="font-sans text-xs tracking-luxury uppercase text-charcoal/40 mb-4">Legenda</h4>
          <div class="flex flex-wrap gap-4">
            <div
              v-for="legend in [
                { tag: 'vegetariano', label: 'Vegetariano', cls: 'border-emerald-200 text-emerald-600 bg-emerald-50' },
                { tag: 'vegano', label: 'Vegano', cls: 'border-green-200 text-green-600 bg-green-50' },
                { tag: 'senza-glutine', label: 'Senza Glutine', cls: 'border-amber-200 text-amber-600 bg-amber-50' },
                { tag: 'firma', label: 'Piatto Firma dello Chef', cls: 'border-gold/40 text-gold-dark bg-amber-50' },
              ]"
              :key="legend.tag"
              class="flex items-center gap-2"
            >
              <span
                class="font-sans text-[9px] tracking-wide uppercase px-2 py-0.5 border"
                :class="legend.cls"
              >
                {{ legend.label }}
              </span>
            </div>
          </div>
          <p class="font-sans text-xs text-charcoal/35 mt-3">
            Si prega di informare il personale di eventuali allergie o intolleranze alimentari.
          </p>
        </div>
      </div>
    </div>

    <ReservationCta />
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
.scrollbar-none {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
