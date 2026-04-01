import { useState } from "react";

function AdminPanel() {
  const [roomName, setRoomName] = useState("");
  const [capacity, setCapacity] = useState("");

  const handleCreateRoom = () => {
    console.log("Create Room:", roomName, capacity);
    // later we connect API
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Create Room</h2>

        <input
          type="text"
          placeholder="Room Name"
          className="w-full mb-3 p-2 border rounded"
          onChange={(e) => setRoomName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Capacity"
          className="w-full mb-4 p-2 border rounded"
          onChange={(e) => setCapacity(e.target.value)}
        />

        <button
          onClick={handleCreateRoom}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          Create Room
        </button>
      </div>
    </div>
  );
}

export default AdminPanel;