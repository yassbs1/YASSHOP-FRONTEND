
<script setup>
import { ref, computed, onMounted } from 'vue'

import {
  obtenirPaniers,
  modifierQuantitePanier,
  supprimerDetailPanier
} from '../services/boutiqueService'

import {
  obtenirProduits,
  obtenirImages,
  obtenirProduit
} from '../services/produitService'

const panier = ref(null)
const produits = ref([])
const images = ref([])
const lignes = ref([])
const chargement = ref(true)
const erreur = ref('')
const message = ref('')
const busy = ref(false)

const total = computed(() =>
  lignes.value.reduce(
    (s, l) => s + Number(l.produit?.prix || 0) * Number(l.quantite),
    0
  )
)

const photo = (id) => {
  const image = images.value.find(
    i => Number(i.produit_id) === Number(id)
  )

  return image?.url_image ||
    'https://placehold.co/120x100?text=YASSHOP'
}

async function charger() {
  chargement.value = true
  erreur.value = ''

  try {
    const [resultatPaniers, resultatProduits, resultatImages] =
      await Promise.all([
        obtenirPaniers(),
        obtenirProduits(),
        obtenirImages()
      ])

    panier.value = (resultatPaniers.paniers || [])[0] || null
    produits.value = resultatProduits.produits || []
    images.value = resultatImages.images || []

    lignes.value = []

    if (panier.value) {
      const details =
        panier.value.DetailPaniers ||
        panier.value.DetailPanier ||
        []

      lignes.value = await Promise.all(
        details.map(async detail => {
          const produit =
            produits.value.find(
              p => Number(p.id) === Number(detail.produit_id)
            ) || await obtenirProduit(detail.produit_id)

          return {
            ...detail,
            produit
          }
        })
      )
    }
  } catch (e) {
    console.error(e)
    erreur.value =
      e.response?.data?.message ||
      'Erreur de chargement du panier.'
  } finally {
    chargement.value = false
  }
}

async function changer(ligne, quantite) {
  if (Number(quantite) < 1) return

  busy.value = true
  message.value = ''

  try {
    await modifierQuantitePanier(
      ligne.id,
      Number(quantite)
    )

    await charger()
  } catch (e) {
    message.value =
      e.response?.data?.message ||
      'Modification impossible.'
  } finally {
    busy.value = false
  }
}

async function retirer(id) {
  if (!confirm('Supprimer cet article du panier ?')) return

  busy.value = true
  message.value = ''

  try {
    await supprimerDetailPanier(id)
    await charger()
  } catch (e) {
    message.value =
      e.response?.data?.message ||
      'Suppression impossible.'
  } finally {
    busy.value = false
  }
}

onMounted(charger)
</script>

<template>
  <div class="container py-5">

    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Mon panier</h1>

      <RouterLink
        to="/catalogue"
        class="btn btn-outline-primary"
      >
        Continuer les achats
      </RouterLink>
    </div>

    <div v-if="chargement" class="text-center py-5">
      Chargement du panier...
    </div>

    <div v-else-if="erreur" class="alert alert-danger">
      {{ erreur }}
      <button
        class="btn btn-sm btn-outline-danger ms-2"
        @click="charger"
      >
        Réessayer
      </button>
    </div>

    <div v-else-if="!lignes.length" class="alert alert-info">
      Votre panier est vide.
    </div>

    <template v-else>

      <div v-if="message" class="alert alert-warning">
        {{ message }}
      </div>

      <div class="table-responsive">
        <table class="table align-middle">

          <thead>
            <tr>
              <th>Produit</th>
              <th>Prix</th>
              <th>Quantité</th>
              <th>Sous-total</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="ligne in lignes"
              :key="ligne.id"
            >
              <td>
                <div class="d-flex align-items-center gap-3">
                  <img
                    :src="photo(ligne.produit_id)"
                    :alt="ligne.produit?.nom"
                    width="75"
                    height="65"
                    style="object-fit: cover"
                  />

                  <span>{{ ligne.produit?.nom }}</span>
                </div>
              </td>

              <td>
                {{ Number(ligne.produit?.prix || 0).toFixed(2) }} $
              </td>

              <td>
                <input
                  class="form-control"
                  style="width: 90px"
                  type="number"
                  min="1"
                  :max="ligne.produit?.quantite_stock"
                  :value="ligne.quantite"
                  :disabled="busy"
                  @change="changer(ligne, $event.target.value)"
                />
              </td>

              <td>
                {{
                  (
                    Number(ligne.produit?.prix || 0) *
                    Number(ligne.quantite)
                  ).toFixed(2)
                }} $
              </td>

              <td>
                <button
                  class="btn btn-sm btn-outline-danger"
                  :disabled="busy"
                  @click="retirer(ligne.id)"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>

        </table>
      </div>

      <div class="text-end">
        <h3>Total : {{ total.toFixed(2) }} $</h3>

        <RouterLink
          to="/commandes"
          class="btn btn-success mt-2"
        >
          Passer à la commande
        </RouterLink>
      </div>

    </template>
  </div>
</template>
