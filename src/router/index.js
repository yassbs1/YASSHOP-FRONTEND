import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import MonCompteView from '../views/MonCompteView.vue'
import AdminView from '../views/AdminView.vue'
import CatalogueView from '../views/CatalogueView.vue'
import ProduitDetailView from '../views/ProduitDetailView.vue'
import PanierView from '../views/PanierView.vue'
import CommandesView from '../views/CommandesView.vue'

const routes = [
  { path: '/', name: 'Accueil', component: HomeView },
  { path: '/connexion', name: 'Connexion', component: LoginView },
  { path: '/inscription', name: 'Inscription', component: RegisterView },
  { path: '/catalogue', name: 'Catalogue', component: CatalogueView, meta: { requiresAuth: true } },
  { path: '/produit/:id', name: 'ProduitDetail', component: ProduitDetailView, meta: { requiresAuth: true } },
  { path: '/panier', name: 'Panier', component: PanierView, meta: { requiresAuth: true } },
  { path: '/commandes', name: 'Commandes', component: CommandesView, meta: { requiresAuth: true } },
  { path: '/mon-compte', name: 'MonCompte', component: MonCompteView, meta: { requiresAuth: true } },
  { path: '/admin', name: 'Admin', component: AdminView, meta: { requiresAuth: true, requiresAdmin: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({ history: createWebHistory(), routes })
router.beforeEach((to) => {
  const token = localStorage.getItem('token')
  let utilisateur = null
  try { utilisateur = JSON.parse(localStorage.getItem('utilisateur') || 'null') } catch { utilisateur = null }
  if (to.meta.requiresAuth && !token) return { path: '/connexion', query: { redirect: to.fullPath } }
  if (to.meta.requiresAdmin && Number(utilisateur?.role_id) !== 4) return { path: '/' }
  if ((to.path === '/connexion' || to.path === '/inscription') && token) return { path: '/' }
  return true
})
export default router
