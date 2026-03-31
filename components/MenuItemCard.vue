<script setup lang="ts">
import type { MenuItem } from '~/types'

defineProps<{ item: MenuItem; layout?: 'grid' | 'list' }>()
</script>

<template>
  <!-- Grid layout (with image) -->
  <article
    v-if="layout === 'grid' && item.image"
    class="group bg-white card-hover border border-cream-dark hover:border-gold/30 overflow-hidden flex flex-col"
  >
    <div class="relative overflow-hidden aspect-[16/10]">
      <img
        :src="item.image"
        :alt="item.name"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <!-- Price on hover -->
      <div class="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span class="font-display text-gold text-2xl">€{{ item.price }}</span>
      </div>
      <!-- Firma badge -->
      <div v-if="item.tags?.includes('firma')" class="absolute top-3 left-3">
        <span class="font-sans text-[9px] tracking-luxury uppercase bg-gold text-dark px-2.5 py-1 font-bold">
          Firma
        </span>
      </div>
    </div>
    <div class="p-5 flex flex-col flex-1">
      <div class="flex flex-wrap gap-1 mb-2">
        <span
          v-for="tag in item.tags?.filter((t) => t !== 'firma')"
          :key="tag"
          class="font-sans text-[9px] tracking-wide uppercase px-1.5 py-0.5 rounded-sm border"
          :class="{
            'border-emerald-200 text-emerald-600 bg-emerald-50': tag === 'vegetariano',
            'border-green-200 text-green-600 bg-green-50': tag === 'vegano',
            'border-amber-200 text-amber-600 bg-amber-50': tag === 'senza-glutine',
          }"
        >
          {{ tag }}
        </span>
      </div>
      <h3 class="font-serif text-lg text-dark mb-2 group-hover:text-burgundy transition-colors duration-300">
        {{ item.name }}
      </h3>
      <p class="font-sans text-xs text-charcoal/55 leading-relaxed flex-1 line-clamp-3">
        {{ item.description }}
      </p>
      <div class="mt-4 pt-4 border-t border-cream-dark flex items-center justify-between">
        <span class="font-display text-gold text-xl font-medium">€{{ item.price }}</span>
        <span v-if="item.subcategory" class="font-sans text-[10px] tracking-wide uppercase text-charcoal/30">
          {{ item.subcategory }}
        </span>
      </div>
    </div>
  </article>

  <!-- List layout (no image or for wine) -->
  <article
    v-else
    class="group flex items-start gap-5 py-6 border-b border-cream-dark last:border-0 hover:bg-cream/50 -mx-4 px-4 transition-colors duration-300"
  >
    <!-- Thumb image if available -->
    <div v-if="item.image" class="shrink-0 w-20 h-20 overflow-hidden">
      <img
        :src="item.image"
        :alt="item.name"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
    </div>
    <!-- No image: decorative diamond -->
    <div v-else class="shrink-0 w-8 flex items-center justify-center pt-1">
      <svg class="w-3 h-3 text-gold/40 fill-current" viewBox="0 0 24 24">
        <path d="M12 0l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z" />
      </svg>
    </div>

    <div class="flex-1 min-w-0">
      <div class="flex items-start justify-between gap-4">
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2 mb-1">
            <h3 class="font-serif text-dark text-base group-hover:text-burgundy transition-colors duration-300">
              {{ item.name }}
            </h3>
            <span
              v-if="item.tags?.includes('firma')"
              class="font-sans text-[9px] tracking-luxury uppercase bg-gold text-dark px-2 py-0.5 font-bold shrink-0"
            >
              Firma
            </span>
          </div>
          <p class="font-sans text-xs text-charcoal/55 leading-relaxed line-clamp-2 mb-2">
            {{ item.description }}
          </p>
          <div class="flex flex-wrap gap-1">
            <span
              v-for="tag in item.tags?.filter((t) => t !== 'firma')"
              :key="tag"
              class="font-sans text-[9px] tracking-wide uppercase px-1.5 py-0.5 border rounded-sm"
              :class="{
                'border-emerald-200 text-emerald-600 bg-emerald-50': tag === 'vegetariano',
                'border-green-200 text-green-600 bg-green-50': tag === 'vegano',
                'border-amber-200 text-amber-600 bg-amber-50': tag === 'senza-glutine',
              }"
            >
              {{ tag }}
            </span>
          </div>
        </div>
        <div class="shrink-0 text-right">
          <span class="font-display text-gold text-xl">€{{ item.price }}</span>
          <span v-if="item.subcategory" class="block font-sans text-[10px] tracking-wide uppercase text-charcoal/30 mt-0.5">
            {{ item.subcategory }}
          </span>
        </div>
      </div>
    </div>
  </article>
</template>
