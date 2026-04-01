import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getRoomSchedule, createBooking } from '../api/bookings'
import { getRooms } from '../api/rooms'
import Navbar from '../components/Navbar'

// Get today's date as YYYY-MM-DD string
const getTodayString = () => {
  const today = new Date()
  return today.toISOString().split('T')[0]
}

const BookRoom = () => {
  const { roomId }  = useParams()
  const navigate    = useNavigate()

  const [room, setRoom]           = useState(null)
  const [date, setDate]           = useState(getTodayString())
  const [slots, setSlots]         = useState([])
  const [loadingSlots, setLoadingSlots] = useState(false)

  // selectedStart and selectedEnd are slot times like "09:00"
  const [selectedStart, setSelectedStart] = useState(null)
  const [selectedEnd, setSelectedEnd]     = useState(null)

  const [booking, setBooking]     = useState(false)
  const [error, setError]         = useState('')
  const [success, setSuccess]     = useState('')

  // Fetch room info to show name
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const { data } = await getRooms()
        const found = data.find((r) => r._id === roomId)
        setRoom(found)
      } catch {
        setError('Failed to load room info')
      }
    }
    fetchRoom()
  }, [roomId])

  // Fetch schedule whenever date changes
  useEffect(() => {
    if (!date) return
    const fetchSchedule = async () => {
      setLoadingSlots(true)
      setSlots([])
      setSelectedStart(null)
      setSelectedEnd(null)
      setError('')
      try {
        const { data } = await getRoomSchedule(roomId, date)
        setSlots(data.slots)
      } catch {
        setError('Failed to load schedule')
      } finally {
        setLoadingSlots(false)
      }
    }
    fetchSchedule()
  }, [date, roomId])

  // Handle slot click logic
  // First click = set start, second click = set end
  const handleSlotClick = (slot) => {
    if (slot.status === 'booked') return  // can't click booked slots

    // If nothing selected yet → set as start
    if (!selectedStart) {
      setSelectedStart(slot.time)
      setSelectedEnd(null)
      return
    }

    // If start already selected and user clicks same slot → deselect
    if (selectedStart === slot.time) {
      setSelectedStart(null)
      setSelectedEnd(null)
      return
    }

    // If start selected and user clicks another slot → set as end
    // Make sure end is after start
    if (slot.time > selectedStart) {
      // Check no booked slots exist between start and end
      const startIndex = slots.findIndex((s) => s.time === selectedStart)
      const endIndex   = slots.findIndex((s) => s.time === slot.time)

      const hasConflict = slots
        .slice(startIndex, endIndex)
        .some((s) => s.status === 'booked')

      if (hasConflict) {
        setError('There is a booked slot between your selected times. Please choose again.')
        setSelectedStart(null)
        setSelectedEnd(null)
        return
      }

      setSelectedEnd(slot.time)
      setError('')
    } else {
      // User clicked a slot before start → reset and set as new start
      setSelectedStart(slot.time)
      setSelectedEnd(null)
    }
  }

  // Calculate end time — add 30 min to selectedEnd slot
  const getEndTime = () => {
    if (!selectedEnd) return null
    const [h, m] = selectedEnd.split(':').map(Number)
    const totalMins = h * 60 + m + 30
    const endH = Math.floor(totalMins / 60).toString().padStart(2, '0')
    const endM = (totalMins % 60).toString().padStart(2, '0')
    return `${endH}:${endM}`
  }

  const handleConfirmBooking = async () => {
    if (!selectedStart || !selectedEnd) {
      setError('Please select both start and end time')
      return
    }

    setBooking(true)
    setError('')
    setSuccess('')

    try {
      await createBooking({
        roomId,
        date,
        startTime: selectedStart,
        endTime: getEndTime(),
      })
      setSuccess('Booking confirmed! Redirecting to your bookings...')
      setTimeout(() => navigate('/my-bookings'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed')
    } finally {
      setBooking(false)
    }
  }

  // Determine slot color
  const getSlotStyle = (slot) => {
    if (slot.status === 'booked') {
      return 'bg-red-100 text-red-500 border border-red-200 cursor-not-allowed'
    }
    if (slot.time === selectedStart || slot.time === selectedEnd) {
      return 'bg-blue-600 text-white border border-blue-600 cursor-pointer'
    }
    // Highlight slots between start and end
    if (selectedStart && selectedEnd) {
      if (slot.time > selectedStart && slot.time <= selectedEnd) {
        return 'bg-blue-100 text-blue-700 border border-blue-200 cursor-pointer'
      }
    }
    return 'bg-green-50 text-green-700 border border-green-200 cursor-pointer hover:bg-green-100'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-3xl mx-auto px-6 py-10">

        {/* Header */}
        <button
          onClick={() => navigate('/rooms')}
          className="text-sm text-gray-400 hover:text-gray-600 mb-6 flex items-center gap-1"
        >
          ← Back to Rooms
        </button>

        <h1 className="text-2xl font-bold text-gray-800 mb-1">
          {room ? room.name : 'Loading...'}
        </h1>
        <p className="text-gray-500 text-sm mb-8">
          Select a date and pick your time slots
        </p>

        {/* Date Picker */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <label className="text-sm font-medium text-gray-700 block mb-2">
            Select Date
          </label>
          <input
            type="date"
            value={date}
            min={getTodayString()}
            onChange={(e) => setDate(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Slots Grid */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">

          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-700">
              Available Slots — {date}
            </h2>
            {/* Legend */}
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-green-200 inline-block"/> Free
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-red-200 inline-block"/> Booked
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-blue-500 inline-block"/> Selected
              </span>
            </div>
          </div>

          {loadingSlots && (
            <p className="text-center text-gray-400 text-sm py-6">Loading slots...</p>
          )}

          {!loadingSlots && slots.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {slots.map((slot) => (
                <button
                  key={slot.time}
                  onClick={() => handleSlotClick(slot)}
                  disabled={slot.status === 'booked'}
                  className={`rounded-xl px-3 py-3 text-xs font-medium text-center transition ${getSlotStyle(slot)}`}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Booking Summary */}
        {selectedStart && (
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-6">
            <h3 className="text-sm font-semibold text-blue-700 mb-3">Booking Summary</h3>
            <div className="text-sm text-blue-800 space-y-1">
              <p><span className="font-medium">Room:</span> {room?.name}</p>
              <p><span className="font-medium">Date:</span> {date}</p>
              <p><span className="font-medium">Start:</span> {selectedStart}</p>
              <p>
                <span className="font-medium">End:</span>{' '}
                {selectedEnd ? getEndTime() : 'Select end slot below'}
              </p>
            </div>
          </div>
        )}

        {/* Error / Success */}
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

        {/* Confirm Button */}
        <button
          onClick={handleConfirmBooking}
          disabled={!selectedStart || !selectedEnd || booking}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-medium py-3 rounded-xl text-sm transition"
        >
          {booking ? 'Confirming...' : 'Confirm Booking'}
        </button>

      </div>
    </div>
  )
}

export default BookRoom