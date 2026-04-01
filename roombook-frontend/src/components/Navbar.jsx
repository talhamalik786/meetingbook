// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { Link } from "react-router-dom";

// function Navbar() {
//   const { user, logout } = useContext(AuthContext);

//   return (
//     <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
//       <h1 className="text-xl font-bold">RoomBook</h1>

//       <div className="flex gap-4 items-center">
//         <Link to="/" className="hover:text-blue-400">Rooms</Link>

//         {!user && (
//           <>
//             <Link to="/login" className="hover:text-blue-400">Login</Link>
//             <Link to="/register" className="hover:text-blue-400">Register</Link>
//           </>
//         )}

//         {user && (
//           <>
//             <Link to="/dashboard" className="hover:text-blue-400">
//               Dashboard
//             </Link>

//             {user.role === "admin" && (
//               <Link to="/admin" className="text-yellow-400 font-semibold">
//                 Admin
//               </Link>
//             )}

//             <button
//               onClick={logout}
//               className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
//             >
//               Logout
//             </button>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


// function Navbar() {
//   return (
//     <nav className="bg-black text-white p-4">
//       Navbar Working
//     </nav>

//   );
// }

// export default Navbar;



// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// function Navbar() {
//   const context = useContext(AuthContext);

//   // ✅ Prevent crash
//   if (!context) {
//     return <div>Loading...</div>;
//   }

//   const { user } = context;

//   return (
//     <div className="bg-black text-white p-4">
//       Navbar Working ✅ {user ? "Logged In" : "Guest"}
//     </div>
//   );
// }

// export default Navbar;


import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      
      {/* Left — Logo */}
      <Link to="/rooms" className="text-xl font-bold text-blue-600 tracking-tight">
        RoomBook
      </Link>

      {/* Right — Nav links + user info */}
      <div className="flex items-center gap-6">
        
        <Link to="/rooms" className="text-sm text-gray-600 hover:text-blue-600 transition">
          Rooms
        </Link>

        <Link to="/my-bookings" className="text-sm text-gray-600 hover:text-blue-600 transition">
          My Bookings
        </Link>

        {/* Show Admin link only if user is admin */}
        {/* {user?.role === 'admin' && (
          <Link to="/admin" className="text-sm text-purple-600 font-medium hover:underline">
            Admin
          </Link>
        )} */}
        {/* {user?.role === 'admin' && (
  <Link to="/admin/rooms" className="text-sm text-purple-600 font-medium hover:underline">
    Manage Rooms
  </Link>
)} */}
   
{user?.role === 'admin' && (
  <div className="flex items-center gap-4">
    <Link to="/admin/rooms"
      className="text-sm text-purple-600 font-medium hover:underline">
      Manage Rooms
    </Link>
    <Link to="/admin/bookings"
      className="text-sm text-purple-600 font-medium hover:underline">
      All Bookings
    </Link>
  </div>
)}

        {/* User name + logout */}
        <div className="flex items-center gap-3 ml-4">
          <span className="text-sm text-gray-700 font-medium">
            {user?.name}
          </span>
          <button
            onClick={handleLogout}
            className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded-lg transition"
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Navbar