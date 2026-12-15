import api from './api'

export const obtenirPaniers = async () => (await api.get('/paniers', { params: { page: 1, limite: 100 } })).data
export const creerPanier = async () => (await api.post('/paniers')).data
export const supprimerPanier = async (id) => (await api.delete(`/paniers/${id}`)).data
export const ajouterAuPanier = async (donnees) => (await api.post('/details-panier', donnees)).data
export const modifierQuantitePanier = async (id, quantite) => (await api.put(`/details-panier/${id}`, { quantite })).data
export const supprimerDetailPanier = async (id) => (await api.delete(`/details-panier/${id}`)).data
export const obtenirCommandes = async () => (await api.get('/commandes', { params: { page: 1, limite: 100 } })).data
export const obtenirCommande = async (id) => (await api.get(`/commandes/${id}`)).data
export const creerCommande = async (donnees) => (await api.post('/commandes', donnees)).data
export const ajouterDetailCommande = async (donnees) => (await api.post('/details-commandes', donnees)).data
export const obtenirDetailsCommande = async () => (await api.get('/details-commandes', { params: { page: 1, limite: 100 } })).data
export const modifierProfil = async (id, donnees) => (await api.put(`/utilisateurs/${id}`, donnees)).data
export const obtenirUtilisateurs = async () => (await api.get('/utilisateurs', { params: { page: 1, limite: 100 } })).data
export const creerUtilisateur = async (donnees) => (await api.post('/utilisateurs', donnees)).data
export const modifierUtilisateur = async (id, donnees) => (await api.put(`/utilisateurs/${id}`, donnees)).data
export const supprimerUtilisateur = async (id) => (await api.delete(`/utilisateurs/${id}`)).data
export const obtenirRoles = async () => (await api.get('/roles', { params: { page: 1, limite: 100 } })).data
export const creerRole = async (donnees) => (await api.post('/roles', donnees)).data
export const modifierRole = async (id, donnees) => (await api.put(`/roles/${id}`, donnees)).data
export const supprimerRole = async (id) => (await api.delete(`/roles/${id}`)).data
export const creerImage = async (donnees) => (await api.post('/images-produits', donnees)).data
export const creerProduit = async (formData) => (await api.post('/produits', formData)).data
export const modifierProduit = async (id, formData) => (await api.put(`/produits/${id}`, formData)).data
export const supprimerProduit = async (id) => (await api.delete(`/produits/${id}`)).data
export const creerCategorie = async (donnees) => (await api.post('/categories', donnees)).data
export const modifierCategorie = async (id, donnees) => (await api.put(`/categories/${id}`, donnees)).data
export const supprimerCategorie = async (id) => (await api.delete(`/categories/${id}`)).data
export const modifierImage = async (id, donnees) => (await api.put(`/images-produits/${id}`, donnees)).data
export const supprimerImage = async (id) => (await api.delete(`/images-produits/${id}`)).data
