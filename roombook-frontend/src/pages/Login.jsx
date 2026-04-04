// import { useState } from 'react'
// import { useNavigate, Link } from 'react-router-dom'
// import { loginUser } from '../api/auth'
// import { useAuth } from '../context/AuthContext'

// const Login = () => {
//   const [form, setForm]       = useState({ email: '', password: '' })
//   const [error, setError]     = useState('')
//   const [loading, setLoading] = useState(false)
//   const { login }             = useAuth()
//   const navigate              = useNavigate()

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')
//     try {
//       const { data } = await loginUser(form)
//       // data contains: { token, user: { name, email, role } }
//       login(data.user, data.token)
//       navigate('/rooms')
//     } catch (err) {
//       setError(err.response?.data?.message || 'Login failed')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//       <div className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-md">

//         <h1 className="text-2xl font-bold text-gray-800 mb-1">Welcome back</h1>
//         <p className="text-gray-500 text-sm mb-6">Login to book your meeting room</p>

//         {error && (
//           <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="text-sm font-medium text-gray-700">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               placeholder="you@example.com"
//               required
//               className="mt-1 w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium text-gray-700">Password</label>
//             <input
//               type="password"
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//               placeholder="••••••••"
//               required
//               className="mt-1 w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm transition disabled:opacity-50"
//           >
//             {loading ? 'Logging in...' : 'Login'}
//           </button>
//         </form>

//         <p className="text-center text-sm text-gray-500 mt-6">
//           No account?{' '}
//           <Link to="/register" className="text-blue-600 font-medium hover:underline">
//             Register here
//           </Link>
//         </p>
//       </div>
//     </div>
//   )
// }

// export default Login

// import { useState } from 'react'
// import { useNavigate, Link } from 'react-router-dom'
// import { loginUser } from '../api/auth'
// import { useAuth } from '../context/AuthContext'

// const Login = () => {
//   const [form, setForm] = useState({ email: '', password: '' })
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)
//   const { login } = useAuth()
//   const navigate = useNavigate()

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')
//     try {
//       const { data } = await loginUser(form)
//       login(data.user, data.token)
//       navigate('/rooms')
//     } catch (err) {
//       setError(err.response?.data?.message || 'Login failed')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div style={{ minHeight: '100vh', background: '#f5f5f3', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: "'DM Sans', sans-serif" }}>

//       <link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

//       <div style={{ display: 'flex', width: '100%', maxWidth: '820px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }}>

//         {/* Left panel */}
//         <div style={{ width: '38%', background: '#0f0f0f', padding: '44px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden' }}>
//           <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '20px', fontWeight: 700, color: '#fff', letterSpacing: '-0.5px' }}>
//             Room<span style={{ color: '#6ee7b7' }}>Book</span>
//           </div>
//           <div>
//             <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: '26px', fontWeight: 600, color: '#fff', lineHeight: 1.3, margin: '0 0 12px', letterSpacing: '-0.5px' }}>
//               Welcome<br />back.
//             </h2>
//             <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, margin: 0 }}>
//               Your team is waiting. Pick up where you left off.
//             </p>
//           </div>
//           <div style={{ display: 'flex', gap: '6px' }}>
//             <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)' }} />
//             <div style={{ width: '20px', height: '6px', borderRadius: '3px', background: '#6ee7b7' }} />
//             <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)' }} />
//           </div>
//         </div>

//         {/* Right panel */}
//         <div style={{ flex: 1, background: '#fff', padding: '44px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
//           <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '20px', fontWeight: 600, color: '#0f0f0f', margin: '0 0 4px', letterSpacing: '-0.3px' }}>
//             Sign in to RoomBook
//           </h3>
//           <p style={{ fontSize: '13px', color: '#888', margin: '0 0 28px' }}>
//             No account yet?{' '}
//             <Link to="/register" style={{ color: '#0f6e56', fontWeight: 500, textDecoration: 'none' }}>Create one free</Link>
//           </p>

//           {error && (
//             <div style={{ background: '#fff5f5', border: '0.5px solid #f09595', borderRadius: '8px', padding: '10px 14px', fontSize: '13px', color: '#a32d2d', marginBottom: '16px' }}>
//               {error}
//             </div>
//           )}

//           <form onSubmit={handleSubmit}>
//             <div style={{ marginBottom: '14px' }}>
//               <label style={{ display: 'block', fontSize: '11px', fontWeight: 500, color: '#888', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Email address</label>
//               <input
//                 type="email" name="email" value={form.email} onChange={handleChange}
//                 placeholder="you@company.com" required
//                 style={{ width: '100%', boxSizing: 'border-box', height: '38px', border: '0.5px solid #e0e0e0', borderRadius: '8px', padding: '0 12px', fontSize: '13.5px', outline: 'none', background: '#fafafa', fontFamily: 'inherit' }}
//               />
//             </div>

//             <div style={{ marginBottom: '24px' }}>
//               <label style={{ display: 'block', fontSize: '11px', fontWeight: 500, color: '#888', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Password</label>
//               <input
//                 type="password" name="password" value={form.password} onChange={handleChange}
//                 placeholder="••••••••" required
//                 style={{ width: '100%', boxSizing: 'border-box', height: '38px', border: '0.5px solid #e0e0e0', borderRadius: '8px', padding: '0 12px', fontSize: '13.5px', outline: 'none', background: '#fafafa', fontFamily: 'inherit' }}
//               />
//             </div>

//             <button
//               type="submit" disabled={loading}
//               style={{ width: '100%', height: '40px', background: loading ? '#555' : '#0f0f0f', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '14px', fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }}
//             >
//               {loading ? 'Signing in...' : 'Sign in'}
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login

import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../api/auth'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [form, setForm]     = useState({ email: '', password: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const { login }           = useAuth()
  const navigate            = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await loginUser(form)
      login(data.user, data.token)
      navigate('/rooms')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="flex w-full max-w-3xl rounded-2xl overflow-hidden shadow-xl">

        {/* ── Left panel ── */}
        <div className="hidden sm:flex w-2/5 bg-blue-500 flex-col justify-between p-10">

          {/* Brand */}
          <div className="text-white font-bold text-xl tracking-tight">
            Meet<span className="text-blue-200">Book</span>
          </div>

          {/* Tagline */}
          <div>
            <h2 className="text-white text-2xl font-semibold leading-snug mb-3">
              Welcome<br />back.
            </h2>
            <p className="text-blue-200 text-sm leading-relaxed">
              Your team is waiting. Pick up where you left off.
            </p>
          </div>

          {/* Dots — second dot active on login page */}
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
            <div className="w-5 h-1.5 bg-white rounded-full" />
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
          </div>

        </div>

        {/* ── Right panel ── */}
        <div className="flex-1 bg-white px-10 py-12 flex flex-col justify-center">

          <h3 className="text-xl font-semibold text-gray-800 mb-1">
            Sign in to RoomBook
          </h3>
          <p className="text-sm text-gray-400 mb-7">
            No account yet?{' '}
            <Link to="/register" className="text-blue-600 font-medium hover:underline">
              Create one free
            </Link>
          </p>

          {/* Error message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                required
                className="w-full h-10 border border-gray-200 rounded-lg px-3 text-sm bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full h-10 border border-gray-200 rounded-lg px-3 text-sm bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition"
            >
              {loading ? 'Signing in...' : 'Log In'}
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Login