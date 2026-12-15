
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const mot_de_passe = ref('')
const erreur = ref('')
const chargement = ref(false)

async function connecter() {
  erreur.value = ''
  chargement.value = true

  try {
    await auth.connexion({
      email: email.value,
      mot_de_passe: mot_de_passe.value
    })

    router.push('/')
  } catch (error) {
    erreur.value =
      error.response?.data?.message || 'Erreur de connexion'
  } finally {
    chargement.value = false
  }
}
</script>

<template>
  <div class="container py-5">
    <div class="card shadow mx-auto p-4" style="max-width: 450px">
      <h2 class="text-center mb-4">Connexion YASSHOP</h2>

      <div v-if="erreur" class="alert alert-danger">
        {{ erreur }}
      </div>

      <form @submit.prevent="connecter">
        <div class="mb-3">
          <label class="form-label">Adresse email</label>
          <input
            v-model.trim="email"
            type="email"
            class="form-control"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label">Mot de passe</label>
          <input
            v-model="mot_de_passe"
            type="password"
            class="form-control"
            required
          />
        </div>

        <button
          class="btn btn-primary w-100"
          :disabled="chargement"
        >
          {{ chargement ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>

      <p class="text-center mt-3">
        Pas encore de compte ?
        <RouterLink to="/inscription">Créer un compte</RouterLink>
      </p>
    </div>
  </div>
</template>
