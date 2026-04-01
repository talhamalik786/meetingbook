import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyBookings, cancelBooking } from '../api/bookings'
import Navbar from '../components/Navbar'

const MyBookings = () => {
  const [bookings, setBookings]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')
  const [cancelling, setCancelling] = useState(null) // stores id of booking being cancelled
  const navigate = useNavigate()

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const { data } = await getMyBookings()
      // backend returns { count, data: [...] }
      setBookings(data.data)
    } catch {
      setError('Failed to load bookings')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return

    setCancelling(id)
    try {
      await cancelBooking(id)
      // refresh list after cancel
      fetchBookings()
    } catch (err) {
      setError(err.response?.data?.message || 'Cancel failed')
    } finally {
      setCancelling(null)
    }
  }

  // Sort bookings — confirmed first, cancelled at bottom
  const sorted = [...bookings].sort((a, b) => {
    if (a.status === b.status) return 0
    return a.status === 'confirmed' ? -1 : 1
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-10">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-1">My Bookings</h1>
            <p className="text-gray-500 text-sm">All your meeting room reservations</p>
          </div>
          <button
            onClick={() => navigate('/rooms')}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition"
          >
            + New Booking
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center text-gray-400 text-sm py-20">
            Loading your bookings...
          </div>
        )}

        {/* Empty state */}
        {!loading && bookings.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-sm mb-4">No bookings yet</p>
            <button
              onClick={() => navigate('/rooms')}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition"
            >
              Book a Room
            </button>
          </div>
        )}

        {/* Bookings list */}
        {!loading && sorted.length > 0 && (
          <div className="space-y-4">
            {sorted.map((booking) => (
              <div
                key={booking._id}
                className={`bg-white rounded-2xl border shadow-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition
                  ${booking.status === 'cancelled'
                    ? 'border-gray-100 opacity-60'
                    : 'border-gray-100'
                  }`}
              >

                {/* Left side — booking info */}
                <div className="flex flex-col gap-2">

                  {/* Room name */}
                  <div className="flex items-center gap-3">
                    <h2 className="text-base font-semibold text-gray-800">
                      {booking.roomId?.name || 'Room'}
                    </h2>
                    {/* Status badge */}
                    <span className={`text-xs font-medium px-3 py-1 rounded-full
                      ${booking.status === 'confirmed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {booking.status === 'confirmed' ? '✓ Confirmed' : '✗ Cancelled'}
                    </span>
                  </div>

                  {/* Date and time */}
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span>📅 {booking.date}</span>
                    <span>🕐 {booking.startTime} – {booking.endTime}</span>
                    {booking.roomId?.floor && (
                      <span>🏢 Floor {booking.roomId.floor}</span>
                    )}
                    {booking.roomId?.capacity && (
                      <span>👥 {booking.roomId.capacity} people</span>
                    )}
                  </div>

                </div>

                {/* Right side — cancel button */}
                {booking.status === 'confirmed' && (
                  <button
                    onClick={() => handleCancel(booking._id)}
                    disabled={cancelling === booking._id}
                    className="shrink-0 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-medium px-5 py-2 rounded-lg transition disabled:opacity-50"
                  >
                    {cancelling === booking._id ? 'Cancelling...' : 'Cancel'}
                  </button>
                )}

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default MyBookings