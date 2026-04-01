import { useEffect, useState } from 'react'
// import { getAllBookings } from '../api/bookings'
import Navbar from '../components/Navbar'
import { getAllBookings, adminCancelBooking } from '../api/bookings'

const AdminBookings = () => {
  const [bookings, setBookings]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')

  // Filter state
  const [filterStatus, setFilterStatus] = useState('all')  // all / confirmed / cancelled
  const [filterDate, setFilterDate]     = useState('')
  const [search, setSearch]             = useState('')      // search by room or user name

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const { data } = await getAllBookings()
        // backend returns { count, data: [...] }
        setBookings(data.data)
      } catch {
        setError('Failed to load bookings')
      } finally {
        setLoading(false)
      }
    }
    fetchAll()
  }, [])

  const [cancelling, setCancelling] = useState(null)

const handleAdminCancel = async (id) => {
  if (!window.confirm('Cancel this booking?')) return
  setCancelling(id)
  try {
    await adminCancelBooking(id)
    // update UI instantly without refetching
    setBookings((prev) =>
      prev.map((b) =>
        b._id === id ? { ...b, status: 'cancelled' } : b
      )
    )
  } catch (err) {
    setError(err.response?.data?.message || 'Cancel failed')
  } finally {
    setCancelling(null)
  }
}

  // Apply filters
  const filtered = bookings.filter((b) => {
    const matchStatus = filterStatus === 'all' || b.status === filterStatus
    const matchDate   = !filterDate || b.date === filterDate
    const matchSearch = !search ||
      b.roomId?.name?.toLowerCase().includes(search.toLowerCase()) ||
      b.userId?.name?.toLowerCase().includes(search.toLowerCase()) ||
      b.userId?.email?.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchDate && matchSearch
  })

  // Stats
  const totalCount     = bookings.length
  const confirmedCount = bookings.filter((b) => b.status === 'confirmed').length
  const cancelledCount = bookings.filter((b) => b.status === 'cancelled').length

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">

        <h1 className="text-2xl font-bold text-gray-800 mb-1">All Bookings</h1>
        <p className="text-gray-500 text-sm mb-8">Admin view — every booking across all rooms</p>

        {/* Stats cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs text-gray-400 mb-1">Total Bookings</p>
            <p className="text-3xl font-bold text-gray-800">{totalCount}</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs text-gray-400 mb-1">Confirmed</p>
            <p className="text-3xl font-bold text-green-600">{confirmedCount}</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs text-gray-400 mb-1">Cancelled</p>
            <p className="text-3xl font-bold text-red-400">{cancelledCount}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6 flex flex-wrap gap-4">

          {/* Search */}
          <input
            type="text"
            placeholder="Search by room or user..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 min-w-[200px]"
          />

          {/* Status filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          {/* Date filter */}
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Clear filters */}
          {(filterStatus !== 'all' || filterDate || search) && (
            <button
              onClick={() => { setFilterStatus('all'); setFilterDate(''); setSearch('') }}
              className="text-sm text-gray-400 hover:text-gray-600 px-3 py-2 rounded-lg hover:bg-gray-50 transition"
            >
              Clear filters
            </button>
          )}

        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center text-gray-400 text-sm py-20">
            Loading bookings...
          </div>
        )}

        {/* Empty */}
        {!loading && filtered.length === 0 && (
          <div className="text-center text-gray-400 text-sm py-20">
            No bookings found.
          </div>
        )}

        {/* Table */}
        {!loading && filtered.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing <span className="font-medium text-gray-800">{filtered.length}</span> bookings
              </p>
            </div>

            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-400 text-xs uppercase">
                <tr>
                  <th className="px-6 py-3 text-left">Room</th>
                  <th className="px-6 py-3 text-left">Booked By</th>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-left">Time</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Action</th>  {/* ← add this */}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50 transition">

                    {/* Room */}
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800">
                        {booking.roomId?.name || '—'}
                      </p>
                      {booking.roomId?.floor && (
                        <p className="text-xs text-gray-400">
                          Floor {booking.roomId.floor}
                        </p>
                      )}
                    </td>

                    {/* User */}
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800">
                        {booking.userId?.name || '—'}
                      </p>
                      <p className="text-xs text-gray-400">
                        {booking.userId?.email || ''}
                      </p>
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 text-gray-600">
                      {booking.date}
                    </td>

                    {/* Time */}
                    <td className="px-6 py-4 text-gray-600">
                      {booking.startTime} – {booking.endTime}
                    </td>

                    {/* Status badge */}
                    <td className="px-6 py-4">
                      <span className={`text-xs font-medium px-3 py-1 rounded-full
                        ${booking.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {booking.status === 'confirmed' ? '✓ Confirmed' : '✗ Cancelled'}
                      </span>
                    </td>
                    {/* Action — cancel button ← new */}
                   <td className="px-6 py-4">
            {booking.status === 'confirmed' ? (
              <button
                onClick={() => handleAdminCancel(booking._id)}
                disabled={cancelling === booking._id}
                className="bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium px-3 py-1.5 rounded-lg transition disabled:opacity-50"
              >
                {cancelling === booking._id ? 'Cancelling...' : 'Cancel'}
              </button>
            ) : (
              <span className="text-xs text-gray-300">—</span>
            )}
                   </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  )
}

export default AdminBookings