import axios from 'axios'

// En producción usa la variable de entorno, en desarrollo usa localhost
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api/v1',
})

export default API