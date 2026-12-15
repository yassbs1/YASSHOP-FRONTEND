
<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'

const auth = useAuthStore()
const router = useRouter()

function seDeconnecter() {
  auth.deconnexion()
  router.push('/connexion')
}
</script>

<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <RouterLink class="navbar-brand fw-bold" to="/">
          YASSHOP
        </RouterLink>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarMenu">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <RouterLink class="nav-link" to="/">
                Accueil
              </RouterLink>
            </li>

            <li class="nav-item">
              <RouterLink class="nav-link" to="/catalogue">
                Catalogue
              </RouterLink>
            </li>

            <li v-if="auth.estConnecte" class="nav-item">
              <RouterLink class="nav-link" to="/panier">Panier</RouterLink>
            </li>
            <li v-if="auth.estConnecte" class="nav-item">
              <RouterLink class="nav-link" to="/commandes">Commandes</RouterLink>
            </li>
            <li v-if="auth.estConnecte" class="nav-item">
              <RouterLink class="nav-link" to="/mon-compte">
                Mon compte
              </RouterLink>
            </li>

            <li v-if="auth.estAdmin" class="nav-item">
              <RouterLink class="nav-link" to="/admin">
                Administration
              </RouterLink>
            </li>
          </ul>

          <div class="d-flex align-items-center gap-3">
            <template v-if="auth.estConnecte">
              <span class="text-white">
                Bonjour, {{ auth.utilisateur?.prenom }}
              </span>

              <button
                class="btn btn-outline-light btn-sm"
                @click="seDeconnecter"
              >
                Déconnexion
              </button>
            </template>

            <template v-else>
              <RouterLink
                class="btn btn-outline-light btn-sm"
                to="/connexion"
              >
                Connexion
              </RouterLink>

              <RouterLink
                class="btn btn-primary btn-sm"
                to="/inscription"
              >
                Inscription
              </RouterLink>
            </template>
          </div>
        </div>
      </div>
    </nav>

    <main>
      <RouterView />
    </main>
  </div>
</template>
