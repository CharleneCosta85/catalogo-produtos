import axios from 'axios'

// Configuração centralizada do Axios utilizando variável de ambiente (.env)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
})

// Métodos HTTP para comunicação com a API REST do MockAPI
export const getProdutos = () => api.get('/produtos')
export const getProdutoById = (id) => api.get(`/produtos/${id}`)
export const createProduto = (data) => api.post('/produtos', data)
export const updateProduto = (id, data) => api.put(`/produtos/${id}`, data)
export const deleteProduto = (id) => api.delete(`/produtos/${id}`)