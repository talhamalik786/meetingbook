import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { getRooms, createRoom, updateRoom, deleteRoom } from '../api/rooms'

// Empty form template
const emptyForm = {
  name: '',
  floor: '',
  capacity: '',
  amenities: '',   // comma-separated string, we'll split before sending
}

const AdminRooms = () => {
  const [rooms, setRooms]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [form, setForm]         = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)   // null = create mode, id = edit mode
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Fetch all rooms on load
  useEffect(() => {
    fetchRooms()
  }, [])

  const fetchRooms = async () => {
    try {
      const { data } = await getRooms()
      setRooms(data)
    } catch {
      setError('Failed to load rooms')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // When admin clicks Edit on a room — fill the form with that room's data
  const handleEdit = (room) => {
    setEditingId(room._id)
    setForm({
      name: room.name,
      floor: room.floor,
      capacity: room.capacity,
      amenities: room.amenities?.join(', ') || '',  // array → "Wifi, Projector"
    })
    setError('')
    setSuccess('')
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Reset form back to create mode
  const handleCancel = () => {
    setEditingId(null)
    setForm(emptyForm)
    setError('')
    setSuccess('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    setSuccess('')

    // Convert amenities string → array
    // "Wifi, Projector, AC" → ["Wifi", "Projector", "AC"]
    const payload = {
      ...form,
      floor: Number(form.floor),
      capacity: Number(form.capacity),
      amenities: form.amenities
        ? form.amenities.split(',').map((a) => a.trim()).filter(Boolean)
        : [],
    }

    try {
      if (editingId) {
        // Edit mode — call PUT
        await updateRoom(editingId, payload)
        setSuccess('Room updated successfully!')
      } else {
        // Create mode — call POST
        await createRoom(payload)
        setSuccess('Room created successfully!')
      }
      handleCancel()       // reset form
      fetchRooms()         // refresh list
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id, name) => {
    // Simple confirmation before deleting
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return

    try {
      await deleteRoom(id)
      setSuccess(`"${name}" deleted.`)
      fetchRooms()
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-10">

        <h1 className="text-2xl font-bold text-gray-800 mb-1">Manage Rooms</h1>
        <p className="text-gray-500 text-sm mb-8">Create, edit, or delete meeting rooms</p>

        {/* ── FORM ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-10">

          <h2 className="text-base font-semibold text-gray-700 mb-5">
            {editingId ? '✏️ Edit Room' : '➕ Create New Room'}
          </h2>

          {error && (
            <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-50 text-green-600 text-sm px-4 py-3 rounded-lg mb-4">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="text-sm font-medium text-gray-700">Room Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Conference Room A"
                required
                className="mt-1 w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Floor</label>
              <input
                type="number"
                name="floor"
                value={form.floor}
                onChange={handleChange}
                placeholder="e.g. 2"
                required
                className="mt-1 w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Capacity</label>
              <input
                type="number"
                name="capacity"
                value={form.capacity}
                onChange={handleChange}
                placeholder="e.g. 10"
                required
                className="mt-1 w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Amenities
                <span className="text-gray-400 font-normal ml-1">(comma separated)</span>
              </label>
              <input
                type="text"
                name="amenities"
                value={form.amenities}
                onChange={handleChange}
                placeholder="e.g. Wifi, Projector, AC"
                className="mt-1 w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Buttons */}
            <div className="sm:col-span-2 flex gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition disabled:opacity-50"
              >
                {submitting
                  ? editingId ? 'Saving...' : 'Creating...'
                  : editingId ? 'Save Changes' : 'Create Room'}
              </button>

              {/* Cancel only shows in edit mode */}
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium px-6 py-2.5 rounded-lg transition"
                >
                  Cancel
                </button>
              )}
            </div>

          </form>
        </div>

        {/* ── ROOMS LIST ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-base font-semibold text-gray-700">All Rooms</h2>
          </div>

          {loading && (
            <p className="text-center text-gray-400 text-sm py-10">Loading...</p>
          )}

          {!loading && rooms.length === 0 && (
            <p className="text-center text-gray-400 text-sm py-10">
              No rooms yet. Create one above.
            </p>
          )}

          {!loading && rooms.length > 0 && (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Floor</th>
                  <th className="px-6 py-3 text-left">Capacity</th>
                  <th className="px-6 py-3 text-left">Amenities</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rooms.map((room) => (
                  <tr key={room._id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-gray-800">{room.name}</td>
                    <td className="px-6 py-4 text-gray-500">{room.floor}</td>
                    <td className="px-6 py-4 text-gray-500">{room.capacity}</td>
                    <td className="px-6 py-4 text-gray-500">
                      {room.amenities?.join(', ') || '—'}
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => handleEdit(room)}
                        className="bg-yellow-50 hover:bg-yellow-100 text-yellow-700 text-xs font-medium px-3 py-1.5 rounded-lg transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(room._id, room.name)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium px-3 py-1.5 rounded-lg transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  )
}

export default AdminRooms