import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
})

// This runs before EVERY request automatically
// It reads the token from localStorage and attaches it
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default API