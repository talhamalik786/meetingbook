import API from './axios'

// Calls POST /api/auth/register
export const registerUser = (data) => API.post('/auth/register', data)

// Calls POST /api/auth/login
export const loginUser = (data) => API.post('/auth/login', data)


