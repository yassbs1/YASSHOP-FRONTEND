
<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  obtenirProduits,
  obtenirCategories,
  obtenirImages
} from '../services/produitService'

const produits = ref([])
const categories = ref([])
const images = ref([])
const categorieSelectionnee = ref('')
const chargement = ref(false)
const erreur = ref('')

const produitsFiltres = computed(() => {
  if (!categorieSelectionnee.value) {
    return produits.value
  }

  return produits.value.filter(
    produit =>
      Number(produit.categorie_id) === Number(categorieSelectionnee.value)
  )
})

const trouverImage = (produitId) => {
  const image = images.value.find(
    img => Number(img.produit_id) === Number(produitId)
  )

  return image?.url_image || 'https://placehold.co/400x300?text=YASSHOP'
}

const chargerCatalogue = async () => {
  chargement.value = true
  erreur.value = ''

  try {
    const [resultatProduits, resultatCategories, resultatImages] =
      await Promise.all([
        obtenirProduits(),
        obtenirCategories(),
        obtenirImages()
      ])

    produits.value = resultatProduits.produits || []
    categories.value = resultatCategories.categories || []
    images.value = resultatImages.images || []
  } catch (error) {
    console.error('Erreur de chargement :', error)
    erreur.value = 'Impossible de charger le catalogue.'
  } finally {
    chargement.value = false
  }
}

onMounted(() => {
  chargerCatalogue()
})
</script>

<template>
  <div class="container py-4">
    <h1 class="mb-4">Notre catalogue</h1>

    <div class="mb-4">
      <label for="categorie" class="form-label">
        Filtrer par catégorie
      </label>

      <select
        id="categorie"
        v-model="categorieSelectionnee"
        class="form-select"
      >
        <option value="">Toutes les catégories</option>

        <option
          v-for="categorie in categories"
          :key="categorie.id"
          :value="categorie.id"
        >
          {{ categorie.nom }}
        </option>
      </select>
    </div>

    <div v-if="chargement" class="text-center py-5">
      Chargement des produits...
    </div>

    <div v-else-if="erreur" class="alert alert-danger">
      {{ erreur }}
      <button class="btn btn-sm btn-outline-danger ms-2" @click="chargerCatalogue">
        Réessayer
      </button>
    </div>

    <div v-else-if="produitsFiltres.length === 0" class="alert alert-info">
      Aucun produit disponible.
    </div>

    <div v-else class="row g-4">
      <div
        v-for="produit in produitsFiltres"
        :key="produit.id"
        class="col-12 col-sm-6 col-lg-4"
      >
        <RouterLink :to="`/produit/${produit.id}`" class="text-decoration-none text-dark h-100 d-block">
        <div class="card h-100 shadow-sm">
          <img
            :src="trouverImage(produit.id)"
            class="card-img-top"
            :alt="produit.nom"
            style="height: 220px; object-fit: cover;"
          />

          <div class="card-body">
            <h5 class="card-title">{{ produit.nom }}</h5>

            <p class="card-text">
              {{ produit.description || 'Aucune description disponible.' }}
            </p>

            <p class="fw-bold text-primary mb-2">
              {{ Number(produit.prix).toFixed(2) }} $
            </p>

            <p class="text-muted">
              Stock : {{ produit.quantite_stock }}
            </p>
            <span class="btn btn-outline-primary">Voir le produit</span>
          </div>
        </div>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
