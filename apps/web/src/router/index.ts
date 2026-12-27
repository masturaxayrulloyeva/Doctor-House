import AppLayout from '@/layouts/AppLayout.vue'
import DoctorDirectoryView from '@/modules/doctor/DoctorDirectoryView.vue'
import DoctorProfileView from '@/modules/doctor/DoctorProfileView.vue'
import HomeView from '@/modules/home/HomeView.vue'
import NaturalView from '@/modules/natural/NaturalView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import NotFoundView from '@/components/NotFoundView.vue'

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: AppLayout,
      children: [
        { path: '', name: 'home', component: HomeView, meta: { title: 'Bosh sahifa' } },
        { path: 'natural', name: 'natural', component: NaturalView, meta: { title: 'Natural' } },
        { path: 'doctor', name: 'doctor', component: DoctorDirectoryView, meta: { title: 'Shifokorlar' } },
        {
          path: 'doctor/:id',
          name: 'doctor-profile',
          component: DoctorProfileView,
          meta: { title: 'Shifokor haqida' },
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
