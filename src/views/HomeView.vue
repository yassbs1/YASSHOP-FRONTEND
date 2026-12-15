
<script>
import api from '../services/api'

export default {
  name: 'HomeView',

  async mounted() {
    try {
      const response = await api.get('/')
      console.log('Réponse du backend :', response.data)
    } catch (error) {
      console.error('Erreur API :', error.message)
    }
  }
}
</script>

<template>
  <div class="container py-5 text-center">
    <h1>YASSHOP</h1>
    <p>Test de connexion avec le backend</p>
  </div>
</template>
