import API from './axios'

// GET /api/rooms — fetch all active rooms
export const getRooms = () => API.get('/rooms')

// POST /api/rooms — admin only: create a new room
export const createRoom = (data) => API.post('/rooms', data)




export const updateRoom = (id, data) => API.put(`/rooms/${id}`, data)
export const deleteRoom = (id) => API.delete(`/rooms/${id}`)