import { useNavigate } from "react-router-dom";

function RoomCard({ room }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition duration-300">
      <h3 className="text-xl font-semibold mb-2">{room.name}</h3>

      <p className="text-gray-600">Capacity: {room.capacity}</p>

      <button
        onClick={() => navigate(`/book/${room._id}`)}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        Book Now
      </button>
    </div>
  );
}

export default RoomCard;