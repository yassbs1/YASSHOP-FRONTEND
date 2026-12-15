
<script setup>
import { ref, onMounted } from 'vue'

import {
  obtenirCommandes,
  obtenirDetailsCommande,
  creerCommande,
  ajouterDetailCommande,
  obtenirPaniers,
  supprimerDetailPanier
} from '../services/boutiqueService'

import { obtenirProduits } from '../services/produitService'

const commandes = ref([])
const details = ref([])
const panier = ref(null)
const lignes = ref([])

const mode = ref('historique')
const erreur = ref('')
const message = ref('')
const chargement = ref(true)
const envoi = ref(false)

const formulaire = ref({
  adresse_livraison: '',
  ville: '',
  code_postal: '',
  mode_paiement: 'Paiement à la livraison'
})

async function charger() {
  chargement.value = true
  erreur.value = ''

  try {
    const [c, d, p, pr] = await Promise.all([
      obtenirCommandes(),
      obtenirDetailsCommande(),
      obtenirPaniers(),
      obtenirProduits()
    ])

    commandes.value = c.commandes || []
    details.value = d.details || []
    panier.value = (p.paniers || [])[0] || null

    const ds =
      panier.value?.DetailPaniers ||
      panier.value?.DetailPanier ||
      []

    lignes.value = ds.map(x => ({
      ...x,
      produit: (pr.produits || []).find(
        y => Number(y.id) === Number(x.produit_id)
      )
    }))

  } catch (e) {
    console.error(e)
    erreur.value =
      e.response?.data?.message ||
      'Chargement impossible.'
  } finally {
    chargement.value = false
  }
}

async function valider() {
  erreur.value = ''
  message.value = ''

  if (!lignes.value.length) {
    erreur.value = 'Votre panier est vide.'
    return
  }

  if (
    !formulaire.value.adresse_livraison ||
    !formulaire.value.ville ||
    !formulaire.value.code_postal
  ) {
    erreur.value = 'Veuillez remplir tous les champs.'
    return
  }

  envoi.value = true

  try {
    const resultat = await creerCommande(formulaire.value)
    const commande = resultat.commande

    for (const ligne of lignes.value) {
      await ajouterDetailCommande({
        commande_id: commande.id,
        produit_id: ligne.produit_id,
        quantite: ligne.quantite
      })
    }

    for (const ligne of lignes.value) {
      await supprimerDetailPanier(ligne.id)
    }

    message.value =
      `Commande #${commande.id} créée avec succès.`

    mode.value = 'historique'

    await charger()

  } catch (e) {
    console.error(e)

    erreur.value =
      e.response?.data?.message ||
      'La commande n’a pas pu être finalisée. Vérifiez vos commandes avant de réessayer.'

    await charger()

  } finally {
    envoi.value = false
  }
}

onMounted(charger)
</script>

<template>
  <div class="container py-5">

    <h1 class="mb-4">Mes commandes</h1>

    <div v-if="chargement">
      Chargement...
    </div>

    <template v-else>

      <div class="btn-group mb-4">
        <button
          class="btn"
          :class="mode === 'historique' ? 'btn-primary' : 'btn-outline-primary'"
          @click="mode = 'historique'"
        >
          Historique
        </button>

        <button
          class="btn"
          :class="mode === 'nouvelle' ? 'btn-primary' : 'btn-outline-primary'"
          @click="mode = 'nouvelle'"
        >
          Nouvelle commande
        </button>
      </div>

      <div v-if="erreur" class="alert alert-danger">
        {{ erreur }}
      </div>

      <div v-if="message" class="alert alert-success">
        {{ message }}
      </div>

      <div v-if="mode === 'nouvelle'">

        <div v-if="!lignes.length" class="alert alert-info">
          Votre panier est vide.
          <RouterLink to="/catalogue">
            Voir le catalogue
          </RouterLink>
        </div>

        <form
          v-else
          class="card card-body"
          @submit.prevent="valider"
        >

          <h4 class="mb-3">Adresse de livraison</h4>

          <div class="row g-3">

            <div class="col-md-6">
              <label class="form-label">Adresse</label>
              <input
                v-model.trim="formulaire.adresse_livraison"
                class="form-control"
                required
                maxlength="250"
              />
            </div>

            <div class="col-md-3">
              <label class="form-label">Ville</label>
              <input
                v-model.trim="formulaire.ville"
                class="form-control"
                required
              />
            </div>

            <div class="col-md-3">
              <label class="form-label">Code postal</label>
              <input
                v-model.trim="formulaire.code_postal"
                class="form-control"
                required
              />
            </div>

            <div class="col-md-6">
              <label class="form-label">Mode de paiement</label>

              <select
                v-model="formulaire.mode_paiement"
                class="form-select"
              >
                <option value="Paiement à la livraison">
                  Paiement à la livraison
                </option>

                <option value="Carte (simulation)">
                  Carte (simulation)
                </option>
              </select>
            </div>

          </div>

          <h5 class="mt-4">
            Articles : {{ lignes.length }}
          </h5>

          <p
            v-for="ligne in lignes"
            :key="ligne.id"
          >
            {{ ligne.produit?.nom || 'Produit' }}
            × {{ ligne.quantite }}
          </p>

          <button
            class="btn btn-success mt-3"
            type="submit"
            :disabled="envoi"
          >
            {{
              envoi
                ? 'Traitement...'
                : 'Confirmer la commande'
            }}
          </button>

          <small class="text-muted mt-2">
            Le backend crée la commande puis ajoute les articles.
          </small>

        </form>
      </div>

      <div
        v-else-if="!commandes.length"
        class="alert alert-info"
      >
        Aucune commande pour le moment.
      </div>

      <div v-else class="table-responsive">

        <table class="table table-striped align-middle">

          <thead>
            <tr>
              <th>N°</th>
              <th>Date</th>
              <th>Statut</th>
              <th>Paiement</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="commande in commandes"
              :key="commande.id"
            >
              <td>#{{ commande.id }}</td>

              <td>
                {{
                  commande.date_commande
                    ? new Date(commande.date_commande).toLocaleDateString('fr-CA')
                    : '—'
                }}
              </td>

              <td>{{ commande.statut }}</td>

              <td>{{ commande.statut_paiement }}</td>

              <td>
                {{ Number(commande.total || 0).toFixed(2) }} $
              </td>
            </tr>
          </tbody>

        </table>
      </div>

    </template>
  </div>
</template>
