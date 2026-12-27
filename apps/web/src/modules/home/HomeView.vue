<script setup lang="ts">
import { Leaf, Stethoscope } from '@lucide/vue'
import { RouterLink } from 'vue-router'
</script>

<template>
  <div>
    <section class="relative overflow-hidden bg-forest text-white">
      <svg
        class="absolute inset-x-0 bottom-6 h-28 w-full opacity-40"
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="none"
          stroke="#8FD0A3"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M0 80H300L330 80 350 30 380 130 405 55 425 80H700L730 80 750 40 780 120 805 65 825 80H1200"
        />
      </svg>
      <div class="relative mx-auto max-w-6xl px-5 pb-28 pt-16 md:pb-36 md:pt-24">
        <p class="mb-6 inline-block rounded-full border border-mint/40 px-3 py-1 text-sm text-mint">
          2030-yilda Ibn Sino tavalludining 1050 yilligi nishonlanadi
        </p>
        <h1 class="max-w-3xl font-display text-4xl font-bold leading-[1.05] md:text-6xl">
          Ibn Sino hikmati. Bugungi kun qulayligi.
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
          Tabiatingizni (mizojingizni) aniqlang, manbasi ko‘rsatilgan damlamalarni toping va namuna shifokorlar
          ro‘yxatini ko‘ring.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink
            to="/natural"
            class="rounded-full bg-mint px-7 py-3.5 font-bold text-forest transition hover:bg-white"
          >
            Natural
          </RouterLink>
          <RouterLink
            to="/doctor"
            class="rounded-full border border-white/40 px-7 py-3.5 transition hover:bg-white/10"
          >
            Doctor
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <h2 class="max-w-2xl font-display text-3xl font-bold text-forest md:text-5xl">Bitta ilova, ikki yo‘nalish</h2>
      <div class="mt-10 grid gap-6 md:grid-cols-2">
        <RouterLink to="/natural" class="rounded-3xl bg-forest p-8 text-white transition hover:bg-moss">
          <Leaf class="text-mint" :size="22" aria-hidden="true" />
          <p class="mt-4 font-bold text-mint">Pulsera Natural</p>
          <h3 class="mt-2 font-display text-2xl font-bold">Mizoj va damlama</h3>
          <ul class="mt-4 space-y-2 text-white/80">
            <li>To‘rt sifat bo‘yicha mizoj testi</li>
            <li>Har bir o‘simlikda daraja va manba havolasi</li>
            <li>Ehtiyot choralari har doim ko‘rinib turadi</li>
          </ul>
        </RouterLink>
        <RouterLink to="/doctor" class="rounded-3xl border border-sage bg-white p-8 transition hover:border-moss">
          <Stethoscope class="text-moss" :size="22" aria-hidden="true" />
          <p class="mt-4 font-bold text-moss">Pulsera Doctor</p>
          <h3 class="mt-2 font-display text-2xl font-bold text-forest">Namuna shifokorlar</h3>
          <ul class="mt-4 space-y-2 text-ink/70">
            <li>Viloyat va yo‘nalish bo‘yicha qidiruv</li>
            <li>Profilda faqat mavjud namuna maydonlari</li>
            <li>Tekshirilgan belgi qo‘yilmaydi — ma’lumot uydirma</li>
          </ul>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
