<script setup lang="ts">
import DemoBanner from '@/components/DemoBanner.vue'
import { sourceNotes } from '@/modules/natural/data'
import HerbBlend from '@/modules/natural/HerbBlend.vue'
import TemperamentQuiz from '@/modules/natural/TemperamentQuiz.vue'
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 py-12 md:py-16">
    <h1 class="font-display text-3xl font-bold text-forest md:text-5xl">Pulsera Natural</h1>
    <p class="mt-3 max-w-2xl text-ink/70">Mizoj testi va manbali damlama. Bu o‘quv demo, davolash kursi emas.</p>

    <DemoBanner class="mt-8">
      Muhim: bu o‘quv demosi. Tavsiyalar shifokor ko‘rigini almashtirmaydi. Homilador, emizikli ayollar, bolalar va
      surunkali kasalligi borlar damlamadan oldin shifokor bilan maslahatlashsin.
    </DemoBanner>

    <div class="mt-6 grid gap-6 lg:grid-cols-2">
      <article class="rounded-3xl border border-sage bg-white p-7">
        <TemperamentQuiz />
      </article>
      <article class="rounded-3xl border border-sage bg-white p-7">
        <HerbBlend />
      </article>
    </div>

    <article class="mt-6 rounded-3xl border border-sage bg-white p-7">
      <h2 class="font-display text-2xl font-bold text-forest">Sirkangabin (oksimel)</h2>
      <p class="mt-2 max-w-3xl text-sm leading-relaxed text-ink/70">
        An’anaviy Fors tibbiyotida sirka, asal va suvdan tayyorlanadigan ichimlik. Manbaga ko‘ra, issiq mizojli kishilar
        uchun yoki issiq fasl va iqlimda oddiy sirkangabin tayyorlanadi. Ichishdan oldin shifokoringizga ayting, ayniqsa
        oshqozon kasalligi bo‘lsa.
      </p>
    </article>

    <div class="mt-10">
      <h2 class="font-display text-3xl font-bold text-forest">Ma’lumotlar qayerdan olingan</h2>
      <p class="mt-3 max-w-2xl text-sm text-ink/70">
        Pulsera hech narsani manbasiz aytmaydi. Darajalar manbalarda turlicha bo‘lishi mumkin, shuning uchun har bir
        yozuvda manba ko‘rsatiladi.
      </p>
      <ul class="mt-6 grid gap-4 text-sm md:grid-cols-2">
        <li v-for="source in sourceNotes" :key="source.url" class="rounded-2xl bg-white p-5">
          <p>
            <b>{{ source.title }}:</b> {{ source.detail }}
          </p>
          <a class="text-moss underline" :href="source.url" target="_blank" rel="noopener noreferrer">Manba</a>
        </li>
      </ul>
    </div>
  </section>
</template>
