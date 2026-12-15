<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { obtenirProduit, obtenirImages } from '../services/produitService'
import { obtenirPaniers, creerPanier, ajouterAuPanier } from '../services/boutiqueService'
const route = useRoute(); const router = useRouter()
const produit = ref(null); const image = ref('https://placehold.co/600x450?text=YASSHOP')
const chargement = ref(true); const erreur = ref(''); const message = ref(''); const quantite = ref(1); const ajout = ref(false)
async function charger() {
  try {
    const [p, imgs] = await Promise.all([obtenirProduit(route.params.id), obtenirImages()])
    produit.value = p
    const liste = imgs.images || []
    const img = liste.find(x => Number(x.produit_id) === Number(route.params.id))
    if (img?.url_image) image.value = img.url_image
  } catch (e) { erreur.value = e.response?.data?.message || 'Impossible de charger ce produit.' }
  finally { chargement.value = false }
}
async function ajouter() {
  message.value = ''; ajout.value = true
  try {
    let paniers = (await obtenirPaniers()).paniers || []
    let panier = paniers[0]
    if (!panier) panier = (await creerPanier()).panier
    await ajouterAuPanier({ panier_id: panier.id, produit_id: produit.value.id, quantite: Number(quantite.value) })
    message.value = 'Produit ajouté au panier avec succès.'
  } catch (e) { message.value = e.response?.data?.message || 'Impossible d’ajouter ce produit.' }
  finally { ajout.value = false }
}
onMounted(charger)
</script>
<template><div class="container py-5"><button class="btn btn-outline-secondary mb-4" @click="router.push('/catalogue')">← Retour au catalogue</button><div v-if="chargement" class="text-center py-5">Chargement...</div><div v-else-if="erreur" class="alert alert-danger">{{ erreur }}</div><div v-else-if="produit" class="row g-5"><div class="col-md-6"><img :src="image" :alt="produit.nom" class="img-fluid rounded shadow-sm w-100" style="max-height:450px;object-fit:contain"></div><div class="col-md-6"><h1>{{ produit.nom }}</h1><p class="text-muted">{{ produit.description || 'Aucune description disponible.' }}</p><h2 class="text-primary my-4">{{ Number(produit.prix).toFixed(2) }} $</h2><p>Stock : <strong>{{ produit.quantite_stock }}</strong></p><div v-if="Number(produit.quantite_stock)>0" class="d-flex gap-2 align-items-center"><input v-model.number="quantite" type="number" min="1" :max="produit.quantite_stock" class="form-control" style="max-width:100px"><button class="btn btn-primary" :disabled="ajout || quantite<1 || quantite>produit.quantite_stock" @click="ajouter">{{ ajout ? 'Ajout...' : 'Ajouter au panier' }}</button></div><span v-else class="badge bg-danger">Rupture de stock</span><div v-if="message" class="alert alert-info mt-3">{{ message }} <RouterLink to="/panier">Voir le panier</RouterLink></div></div></div></div></template>
