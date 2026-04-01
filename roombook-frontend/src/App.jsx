
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
// import { AuthProvider } from './context/AuthContext'
// import ProtectedRoute from './routes/ProtectedRoute'
// import AdminRoute from './routes/AdminRoute'
// import Login from './pages/Login'
// import Register from './pages/Register'

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/"         element={<Navigate to="/login" />} />
//           <Route path="/login"    element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* Protected pages come in Phase 3+ */}
//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   )
// }

// export default App



// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import ProtectedRoute from "./components/ProtectedRoute";

// import Rooms from "./pages/Rooms";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// // import Dashboard from "./pages/Dashboard";
// // import AdminPanel from "./pages/AdminPanel";
// // import BookRoom from "./pages/BookRoom";

// function App() {
//   return (
//     <BrowserRouter>
//       {/* Navbar always visible */}
//       <Navbar />

//       {/* Page Content */}
//       <div className="min-h-screen bg-gray-100">
//         <Routes>

//           {/* Public Routes */}
//           <Route path="/" element={<Rooms />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* User Protected Routes */}
//           {/* <Route
//             path="/dashboard"
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             } */}
//           {/* /> */}

//           {/* <Route
//             path="/book/:id"
//             element={
//               <ProtectedRoute>
//                 <BookRoom />
//               </ProtectedRoute>
//             }
//           /> */}

//           {/* Admin Protected Route */}
//           <Route
//             path="/admin"
//             element={
//               <ProtectedRoute role="admin">
//                 <AdminPanel />
//               </ProtectedRoute>
//             }
//           />

//         </Routes>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;


// function App() {
//   return <h1>Hello World</h1>;
// }
// export default App

// import Navbar from "./components/Navbar";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <h1>App Running</h1>
//     </>
//   );
// }

// export default App;

// import Navbar from "./components/Navbar";

// function App() {
//   return <Navbar />;
// }

// export default App


// import { BrowserRouter, Routes, Route } from 'react-router-dom'

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<div className="text-2xl font-bold text-center mt-20">RoomBook 🚀</div>} />
//       </Routes>
//     </BrowserRouter>
//   )
// }

// export default App

// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
// import { AuthProvider } from './context/AuthContext'
// import ProtectedRoute from './routes/ProtectedRoute'
// import AdminRoute from './routes/AdminRoute'
// import Login from './pages/Login'
// import Register from './pages/Register'

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/"         element={<Navigate to="/login" />} />
//           <Route path="/login"    element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* Protected pages come in Phase 3+ */}
//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   )
// }

// export default App

// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
// import { AuthProvider } from './context/AuthContext'
// import ProtectedRoute from './routes/ProtectedRoute'
// import AdminRoute from './routes/AdminRoute'
// import Login from './pages/Login'
// import Register from './pages/Register'
// import Rooms from './pages/Rooms'
// import BookRoom from './pages/BookRoom'

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/"         element={<Navigate to="/login" />} />
//           <Route path="/login"    element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* Protected routes */}
//           <Route path="/rooms" element={
//             <ProtectedRoute>
//               <Rooms />
//             </ProtectedRoute>
//           } />

//           <Route path="/book/:roomId" element={
//   <ProtectedRoute>
//     <BookRoom />
//   </ProtectedRoute>
// } />

//           {/* Phase 4+ routes go here */}
//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   )
// }

// export default App


import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './routes/ProtectedRoute'
import AdminRoute from './routes/AdminRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Rooms from './pages/Rooms'
import BookRoom from './pages/BookRoom'
import AdminRooms from './pages/AdminRooms'    
import MyBookings from './pages/MyBookings'
import AdminBookings from './pages/AdminBookings'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"         element={<Navigate to="/login" />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route path="/rooms" element={
            <ProtectedRoute>
              <Rooms />
            </ProtectedRoute>
          } />

          <Route path="/book/:roomId" element={
            <ProtectedRoute>
              <BookRoom />
            </ProtectedRoute>
          } />
          <Route path="/admin/bookings" element={
  <ProtectedRoute>
    <AdminRoute>
      <AdminBookings />
    </AdminRoute>
  </ProtectedRoute>
} />
          <Route path="/my-bookings" element={
          <ProtectedRoute>
            <MyBookings />
          </ProtectedRoute>
             } />

          {/* Admin only */}
          <Route path="/admin/rooms" element={
            <ProtectedRoute>
              <AdminRoute>
                <AdminRooms />
              </AdminRoute>
            </ProtectedRoute>
          } />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App