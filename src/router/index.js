
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'

const routes = [
  {
    path: '/',
    name: 'Accueil',
    component: HomeView
  },
  {
    path: '/connexion',
    name: 'Connexion',
    component: LoginView
  },
  {
    path: '/inscription',
    name: 'Inscription',
    component: RegisterView
  },
  {
    path: '/mon-compte',
    name: 'MonCompte',
    component: () => import('../views/MonCompteView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../views/AdminView.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const token = localStorage.getItem('token')
  const utilisateur = JSON.parse(
    localStorage.getItem('utilisateur') || 'null'
  )

  if (to.meta.requiresAuth && !token) {
    return { name: 'Connexion' }
  }

  if (to.meta.requiresAdmin && Number(utilisateur?.role_id) !== 4) {
    return { name: 'Accueil' }
  }

  if (to.name === 'Connexion' && token) {
    return { name: 'Accueil' }
  }

  return true
})

export default router
