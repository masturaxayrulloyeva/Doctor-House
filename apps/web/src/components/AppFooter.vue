<script setup lang="ts">
import { PhoneCall } from '@lucide/vue'
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="border-t border-sage/70 bg-surface">
    <div class="mx-auto max-w-6xl px-4 py-10 sm:px-5">
      <div class="grid gap-8 md:grid-cols-3">
        <div>
          <p class="font-display text-xl font-bold tracking-tight text-heading">Pulsera</p>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            O‘zbekiston uchun ma’rifiy sog‘liqni saqlash platformasi: an’anaviy merosni ilmiy dalillar va tibbiy
            ehtiyotkorlik bilan uyg‘unlashtiramiz.
          </p>
        </div>

        <div>
          <p class="text-sm font-bold text-heading">Bo‘limlar</p>
          <ul class="mt-3 space-y-2 text-sm text-ink/80">
            <li>
              <RouterLink to="/natural#mizoj-testi" class="hover:text-primary hover:underline">
                Mizoj testi (ma’rifiy)
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/natural#osimliklar" class="hover:text-primary hover:underline">
                Manbali dorivor o‘simliklar
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/#qachon-shifokor" class="hover:text-primary hover:underline">
                Qachon o‘zim, qachon shifokor?
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/doctor" class="hover:text-primary hover:underline">
                Pulsera Doctor (namuna katalog)
              </RouterLink>
            </li>
          </ul>
        </div>

        <div class="rounded-2xl border border-sage/75 bg-paper p-4 text-sm">
          <p class="flex items-center gap-2 font-bold text-heading">
            <PhoneCall :size="16" class="shrink-0 text-primary" aria-hidden="true" />
            Shoshilinch va rasmiy aloqa
          </p>
          <p class="mt-2 leading-relaxed text-ink/80">
            Hayot uchun xavfli alomatlarda darhol <strong class="text-heading">103</strong> tez tibbiy yordamiga
            qo‘ng‘iroq qiling. O‘zbekiston SSV ishonch telefoni: <strong class="text-heading">1003</strong>.
          </p>
          <a
            href="https://gov.uz/ssv"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-2 inline-block text-xs font-semibold text-primary underline"
          >
            O‘zbekiston SSV rasmiy portali
          </a>
        </div>
      </div>

      <div class="mt-8 space-y-2 border-t border-sage/60 pt-5 text-xs leading-relaxed text-muted">
        <p>
          Matnlar va ma'lumotlar tuzilmasi ochiq manbalar asosida tayyorlangan va texnik jihatdan AI yordamida
          tartiblangan; yakuniy tibbiy qaror shifokor bilan qabul qilinadi.
        </p>
        <p>
          © 2026 Pulsera. Barcha materiallar faqat ma’rifiy maqsadda berilgan — tibbiy tashxis qo‘ymaydi, davolashni
          kafolatlamaydi va shifokor ko‘rigini almashtirmaydi.
        </p>
      </div>
    </div>
  </footer>
</template>
