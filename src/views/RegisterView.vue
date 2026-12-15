
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const formulaire = ref({
  nom: '',
  prenom: '',
  email: '',
  mot_de_passe: '',
  telephone: ''
})

const erreur = ref('')
const message = ref('')
const chargement = ref(false)

async function inscrire() {
  erreur.value = ''
  message.value = ''
  chargement.value = true

  try {
    await auth.inscription(formulaire.value)
    message.value = 'Inscription réussie ! Connectez-vous.'
    setTimeout(() => router.push('/connexion'), 1200)
  } catch (error) {
    erreur.value =
      error.response?.data?.message || 'Erreur lors de l’inscription'
  } finally {
    chargement.value = false
  }
}
</script>

<template>
  <div class="container py-5">
    <div class="card shadow mx-auto p-4" style="max-width: 500px">
      <h2 class="text-center mb-4">Créer un compte</h2>

      <div v-if="erreur" class="alert alert-danger">{{ erreur }}</div>
      <div v-if="message" class="alert alert-success">{{ message }}</div>

      <form @submit.prevent="inscrire">
        <div class="mb-3">
          <label class="form-label">Nom</label>
          <input v-model.trim="formulaire.nom" class="form-control" required />
        </div>

        <div class="mb-3">
          <label class="form-label">Prénom</label>
          <input v-model.trim="formulaire.prenom" class="form-control" required />
        </div>

        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model.trim="formulaire.email" type="email" class="form-control" required />
        </div>

        <div class="mb-3">
          <label class="form-label">Mot de passe</label>
          <input
            v-model="formulaire.mot_de_passe"
            type="password"
            minlength="8"
            class="form-control"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label">Téléphone</label>
          <input v-model.trim="formulaire.telephone" class="form-control" />
        </div>

        <button class="btn btn-success w-100" :disabled="chargement">
          {{ chargement ? 'Inscription...' : 'Créer mon compte' }}
        </button>
      </form>

      <p class="text-center mt-3">
        Déjà inscrit ?
        <RouterLink to="/connexion">Se connecter</RouterLink>
      </p>
    </div>
  </div>
</template>
