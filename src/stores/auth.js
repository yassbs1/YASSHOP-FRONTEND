
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import api from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token'))
  const utilisateur = ref(
    JSON.parse(localStorage.getItem('utilisateur') || 'null')
  )

  const estConnecte = computed(() => !!token.value)
  const estAdmin = computed(() => Number(utilisateur.value?.role_id) === 4)

  async function connexion(credentials) {
    const response = await api.post('/auth/connexion', credentials)

    token.value = response.data.token
    utilisateur.value = response.data.utilisateur

    localStorage.setItem('token', token.value)
    localStorage.setItem('utilisateur', JSON.stringify(utilisateur.value))

    return response.data
  }

  async function inscription(donnees) {
    const response = await api.post('/auth/inscription', donnees)
    return response.data
  }

  function deconnexion() {
    token.value = null
    utilisateur.value = null

    localStorage.removeItem('token')
    localStorage.removeItem('utilisateur')
  }

  return {
    token,
    utilisateur,
    estConnecte,
    estAdmin,
    connexion,
    inscription,
    deconnexion
  }
})
