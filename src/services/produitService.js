import api from './api'

export const obtenirProduits = async (page = 1, limite = 100) => (await api.get('/produits', { params: { page, limite } })).data
export const obtenirProduit = async (id) => (await api.get(`/produits/${id}`)).data
export const obtenirCategories = async (page = 1, limite = 100) => (await api.get('/categories', { params: { page, limite } })).data
export const obtenirImages = async (page = 1, limite = 100) => (await api.get('/images-produits', { params: { page, limite } })).data
