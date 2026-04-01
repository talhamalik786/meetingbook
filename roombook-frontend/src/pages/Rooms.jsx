// import { useEffect, useState } from "react";
// import API from "../api/axios";
// import RoomCard from "../components/RoomCard";

// function Rooms() {
//   const [rooms, setRooms] = useState([]);

//   useEffect(() => {
//     API.get("/rooms")
//       .then(res => setRooms(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h2 className="text-2xl font-bold mb-6">Available Rooms</h2>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {rooms.map(room => (
//           <RoomCard key={room._id} room={room} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Rooms;

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRooms } from '../api/rooms'
import Navbar from '../components/Navbar'

const Rooms = () => {
  const [rooms, setRooms]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const navigate              = useNavigate()

  // Fetch rooms when page loads
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const { data } = await getRooms()
        setRooms(data)
      } catch (err) {
        setError('Failed to load rooms')
      } finally {
        setLoading(false)
      }
    }
    fetchRooms()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">

        <h1 className="text-2xl font-bold text-gray-800 mb-1">Available Rooms</h1>
        <p className="text-gray-500 text-sm mb-8">Select a room to view slots and book</p>

        {/* Loading state */}
        {loading && (
          <div className="text-center text-gray-400 py-20 text-sm">Loading rooms...</div>
        )}

        {/* Error state */}
        {error && (
          <div className="text-center text-red-500 py-20 text-sm">{error}</div>
        )}

        {/* Empty state */}
        {!loading && !error && rooms.length === 0 && (
          <div className="text-center text-gray-400 py-20 text-sm">
            No rooms available yet.
          </div>
        )}

        {/* Rooms grid */}
        {!loading && !error && rooms.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div
                key={room._id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-4"
              >
                {/* Room name + floor */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">{room.name}</h2>
                  <p className="text-sm text-gray-400">Floor {room.floor}</p>
                </div>

                {/* Capacity */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>👥</span>
                  <span>{room.capacity} people</span>
                </div>

                {/* Amenities */}
                {room.amenities?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {room.amenities.map((item, index) => (
                      <span
                        key={index}
                        className="bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                {/* Book button */}
                <button
                  onClick={() => navigate(`/book/${room._id}`)}
                  className="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2.5 rounded-lg transition"
                >
                  Book Room
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default Rooms