<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { obtenirCommandes } from '../services/boutiqueService'
const auth = useAuthStore()
const commandes = ref([])
const chargement = ref(true)
const erreur = ref('')
onMounted(async () => {
  try { commandes.value = (await obtenirCommandes()).commandes || [] }
  catch (e) { erreur.value = e.response?.data?.message || 'Impossible de charger les commandes.' }
  finally { chargement.value = false }
})
</script>
<template>
  <div class="container py-5">
    <h1 class="mb-4">Mon compte YASSHOP</h1>
    <div class="row g-4">
      <div class="col-lg-5">
        <div class="card card-body h-100">
          <h4>Mes informations</h4>
          <p><strong>Nom :</strong> {{ auth.utilisateur?.nom }}</p>
          <p><strong>Prénom :</strong> {{ auth.utilisateur?.prenom }}</p>
          <p><strong>Email :</strong> {{ auth.utilisateur?.email }}</p>
          <p><strong>Type de compte :</strong> {{ Number(auth.utilisateur?.role_id) === 4 ? 'Administrateur' : 'Client' }}</p>
          <RouterLink to="/commandes" class="btn btn-outline-primary align-self-start">Voir mes commandes</RouterLink>
        </div>
      </div>
      <div class="col-lg-7">
        <div class="card card-body">
          <h4>Mes dernières commandes</h4>
          <div v-if="chargement">Chargement...</div>
          <div v-else-if="erreur" class="alert alert-warning">{{ erreur }}</div>
          <div v-else-if="!commandes.length" class="alert alert-info">Vous n'avez pas encore passé de commande.</div>
          <div v-else class="table-responsive"><table class="table"><thead><tr><th>N°</th><th>Date</th><th>Statut</th><th>Total</th></tr></thead><tbody><tr v-for="c in commandes.slice(0,5)" :key="c.id"><td>#{{ c.id }}</td><td>{{ new Date(c.date_commande).toLocaleDateString('fr-CA') }}</td><td>{{ c.statut }}</td><td>{{ Number(c.total).toFixed(2) }} $</td></tr></tbody></table></div>
        </div>
      </div>
    </div>
  </div>
</template>
