import API from './axios'

// GET /api/bookings/:roomId/schedule?date=YYYY-MM-DD
export const getRoomSchedule = (roomId, date) =>
  API.get(`/bookings/${roomId}/schedule?date=${date}`)

// POST /api/bookings
export const createBooking = (data) => API.post('/bookings', data)

// GET /api/bookings/my
export const getMyBookings = () => API.get('/bookings/my')

// PATCH /api/bookings/:id/cancel
export const cancelBooking = (id) => API.patch(`/bookings/${id}/cancel`)

export const getAllBookings = () => API.get('/bookings')
export const adminCancelBooking = (id) => API.patch(`/bookings/${id}/admin-cancel`)