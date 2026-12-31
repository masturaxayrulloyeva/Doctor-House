import NotFoundView from '@/components/NotFoundView.vue'
import AppLayout from '@/layouts/AppLayout.vue'
import DoctorDirectoryView from '@/modules/doctor/DoctorDirectoryView.vue'
import DoctorProfileView from '@/modules/doctor/DoctorProfileView.vue'
import HomeView from '@/modules/home/HomeView.vue'
import NaturalView from '@/modules/natural/NaturalView.vue'
import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 80,
      }
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: AppLayout,
      children: [
        { path: '', name: 'home', component: HomeView, meta: { title: 'Bosh sahifa' } },
        { path: 'natural', name: 'natural', component: NaturalView, meta: { title: 'Pulsera Natural' } },
        { path: 'doctor', name: 'doctor', component: DoctorDirectoryView, meta: { title: 'Pulsera Doctor' } },
        {
          path: 'doctor/:id',
          name: 'doctor-profile',
          component: DoctorProfileView,
          meta: { title: 'Shifokor profili' },
        },
        { path: ':pathMatch(.*)*', name: 'not-found', component: NotFoundView, meta: { title: 'Sahifa topilmadi' } },
      ],
    },
  ],
})

router.afterEach((to) => {
  const pageTitle = to.meta.title
  document.title = pageTitle ? `${pageTitle} — Pulsera` : 'Pulsera'
})
