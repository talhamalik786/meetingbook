// import { useState } from 'react'
// import { useNavigate, Link } from 'react-router-dom'
// import { registerUser } from '../api/auth'

// const Register = () => {
//   const [form, setForm]       = useState({ name: '', email: '', password: '' })
//   const [error, setError]     = useState('')
//   const [loading, setLoading] = useState(false)
//   const navigate              = useNavigate()

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')
//     try {
//       await registerUser(form)
//       navigate('/login')   // after register → go to login
//     } catch (err) {
//       setError(err.response?.data?.message || 'Registration failed')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center">
//       <div className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-md">

//         <h1 className="text-2xl font-bold text-gray-800 mb-1">Create account</h1>
//         <p className="text-gray-500 text-sm mb-6">Start booking meeting rooms today</p>

//         {error && (
//           <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="text-sm font-medium text-gray-700">Full name</label>
//             <input
//               type="text"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               placeholder="John Doe"
//               required
//               className="mt-1 w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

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
//             {loading ? 'Creating account...' : 'Register'}
//           </button>
//         </form>

//         <p className="text-center text-sm text-gray-500 mt-6">
//           Already have an account?{' '}
//           <Link to="/login" className="text-blue-600 font-medium hover:underline">
//             Login here
//           </Link>
//         </p>
//       </div>
//     </div>
//   )
// }

// export default Register


// import { useState } from 'react'
// import { useNavigate, Link } from 'react-router-dom'
// import { registerUser } from '../api/auth'

// const Register = () => {
//   const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
//   const [errors, setErrors] = useState({})
//   const [loading, setLoading] = useState(false)
//   const [apiError, setApiError] = useState('')
//   const navigate = useNavigate()

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value })
//     setErrors({ ...errors, [e.target.name]: '' })
//   }

//   // Password strength
//   const getStrength = (pass) => {
//     let score = 0
//     if (pass.length >= 8) score++
//     if (/[A-Z]/.test(pass)) score++
//     if (/[0-9]/.test(pass)) score++
//     if (/[^A-Za-z0-9]/.test(pass)) score++
//     return score
//   }

//   const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong']
//   const strengthColor = ['', '#e24b4a', '#ef9f27', '#1d9e75', '#1d9e75']

//   const validate = () => {
//     const newErrors = {}
//     if (!form.name.trim()) newErrors.name = 'Name is required'
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email'
//     if (form.password.length < 8) newErrors.password = 'Password must be at least 8 characters'
//     if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
//     return newErrors
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     const newErrors = validate()
//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors)
//       return
//     }
//     setLoading(true)
//     setApiError('')
//     try {
//       await registerUser({
//         name: form.name,
//         email: form.email,
//         password: form.password
//       })
//       navigate('/login')
//     } catch (err) {
//       setApiError(err.response?.data?.message || 'Registration failed')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const strength = getStrength(form.password)

//   return (
//     <div style={{ minHeight: '100vh', background: '#f5f5f3', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: "'DM Sans', sans-serif" }}>

//       <link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />

//       <div style={{ display: 'flex', width: '100%', maxWidth: '820px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }}>

//         {/* Left panel */}
//         <div style={{ width: '38%', background: '#445686', padding: '44px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
//           <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '20px', fontWeight: 700, color: '#fff', letterSpacing: '-0.5px' }}>
//             Meet<span style={{ color: '#6ee7b7' }}>Book</span>
//           </div>
//           <div style={{ zIndex: 1 }}>
//             <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: '26px', fontWeight: 600, color: '#fff', lineHeight: 1.3, margin: '0 0 12px', letterSpacing: '-0.5px' }}>
//               Book smarter.<br />Meet better.
//             </h2>
//             <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, margin: 0 }}>
//               Reserve meeting rooms in seconds. Real-time availability, zero conflicts.
//             </p>
//           </div>
//           <div style={{ display: 'flex', gap: '6px' }}>
//             <div style={{ width: '20px', height: '6px', borderRadius: '3px', background: '#6ee7b7' }} />
//             <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)' }} />
//             <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)' }} />
//           </div>
//         </div>

//         {/* Right panel */}
//         <div style={{ flex: 1, background: '#fff', padding: '44px 40px' }}>
//           <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '20px', fontWeight: 600, color: '#0f0f0f', margin: '0 0 4px', letterSpacing: '-0.3px' }}>
//             Create your account
//           </h3>
//           <p style={{ fontSize: '13px', color: '#888', margin: '0 0 28px' }}>
//             Already have one?{' '}
//             <Link to="/login" style={{ color: '#0f6e56', fontWeight: 500, textDecoration: 'none' }}>Sign in instead</Link>
//           </p>

//           {apiError && (
//             <div style={{ background: '#fff5f5', border: '0.5px solid #f09595', borderRadius: '8px', padding: '10px 14px', fontSize: '13px', color: '#a32d2d', marginBottom: '16px' }}>
//               {apiError}
//             </div>
//           )}

//           <form onSubmit={handleSubmit}>

//             {/* Name */}
//             <div style={{ marginBottom: '14px' }}>
//               <label style={{ display: 'block', fontSize: '11px', fontWeight: 500, color: '#888', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Full name</label>
//               <input
//                 type="text" name="name" value={form.name} onChange={handleChange}
//                 placeholder="John Doe"
//                 style={{ width: '100%', boxSizing: 'border-box', height: '38px', border: errors.name ? '0.5px solid #e24b4a' : '0.5px solid #e0e0e0', borderRadius: '8px', padding: '0 12px', fontSize: '13.5px', outline: 'none', background: '#fafafa', fontFamily: 'inherit' }}
//               />
//               {errors.name && <p style={{ fontSize: '11px', color: '#e24b4a', margin: '4px 0 0' }}>{errors.name}</p>}
//             </div>

//             {/* Email */}
//             <div style={{ marginBottom: '14px' }}>
//               <label style={{ display: 'block', fontSize: '11px', fontWeight: 500, color: '#888', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Email address</label>
//               <input
//                 type="email" name="email" value={form.email} onChange={handleChange}
//                 placeholder="you@company.com"
//                 style={{ width: '100%', boxSizing: 'border-box', height: '38px', border: errors.email ? '0.5px solid #e24b4a' : '0.5px solid #e0e0e0', borderRadius: '8px', padding: '0 12px', fontSize: '13.5px', outline: 'none', background: '#fafafa', fontFamily: 'inherit' }}
//               />
//               {errors.email && <p style={{ fontSize: '11px', color: '#e24b4a', margin: '4px 0 0' }}>{errors.email}</p>}
//             </div>

//             {/* Password */}
//             <div style={{ marginBottom: '14px' }}>
//               <label style={{ display: 'block', fontSize: '11px', fontWeight: 500, color: '#888', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Password</label>
//               <input
//                 type="password" name="password" value={form.password} onChange={handleChange}
//                 placeholder="Min. 8 characters"
//                 style={{ width: '100%', boxSizing: 'border-box', height: '38px', border: errors.password ? '0.5px solid #e24b4a' : '0.5px solid #e0e0e0', borderRadius: '8px', padding: '0 12px', fontSize: '13.5px', outline: 'none', background: '#fafafa', fontFamily: 'inherit' }}
//               />
//               {/* Strength bars */}
//               {form.password && (
//                 <div style={{ display: 'flex', gap: '3px', marginTop: '6px' }}>
//                   {[1,2,3,4].map(i => (
//                     <div key={i} style={{ flex: 1, height: '3px', borderRadius: '2px', background: i <= strength ? strengthColor[strength] : '#e0e0e0', transition: 'background 0.2s' }} />
//                   ))}
//                 </div>
//               )}
//               {form.password && (
//                 <p style={{ fontSize: '11px', color: strengthColor[strength], margin: '4px 0 0' }}>
//                   {strengthLabel[strength]} password
//                 </p>
//               )}
//               {errors.password && <p style={{ fontSize: '11px', color: '#e24b4a', margin: '4px 0 0' }}>{errors.password}</p>}
//             </div>

//             {/* Confirm Password */}
//             <div style={{ marginBottom: '20px' }}>
//               <label style={{ display: 'block', fontSize: '11px', fontWeight: 500, color: '#888', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Confirm password</label>
//               <input
//                 type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
//                 placeholder="Re-enter your password"
//                 style={{ width: '100%', boxSizing: 'border-box', height: '38px', border: errors.confirmPassword ? '0.5px solid #e24b4a' : form.confirmPassword && form.password === form.confirmPassword ? '0.5px solid #1d9e75' : '0.5px solid #e0e0e0', borderRadius: '8px', padding: '0 12px', fontSize: '13.5px', outline: 'none', background: '#fafafa', fontFamily: 'inherit' }}
//               />
//               {form.confirmPassword && form.password === form.confirmPassword && (
//                 <p style={{ fontSize: '11px', color: '#1d9e75', margin: '4px 0 0' }}>Passwords match</p>
//               )}
//               {errors.confirmPassword && <p style={{ fontSize: '11px', color: '#e24b4a', margin: '4px 0 0' }}>{errors.confirmPassword}</p>}
//             </div>

//             <button
//               type="submit" disabled={loading}
//               style={{ width: '100%', height: '40px', background: loading ? '#555' : '#0f0f0f', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '14px', fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit', letterSpacing: '0.2px' }}
//             >
//               {loading ? 'Creating account...' : 'Create account'}
//             </button>

//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Register

import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../api/auth'

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const getStrength = (pass) => {
    let score = 0
    if (pass.length >= 8) score++
    if (/[A-Z]/.test(pass)) score++
    if (/[0-9]/.test(pass)) score++
    if (/[^A-Za-z0-9]/.test(pass)) score++
    return score
  }

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong']
  const strengthColor = ['', 'text-red-500', 'text-yellow-500', 'text-green-600', 'text-green-600']
  const strengthBar   = ['', 'bg-red-400', 'bg-yellow-400', 'bg-green-500', 'bg-green-500']

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email'
    if (form.password.length < 8) newErrors.password = 'Password must be at least 8 characters'
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setLoading(true)
    setApiError('')
    try {
      await registerUser({
        name: form.name,
        email: form.email,
        password: form.password
      })
      navigate('/login')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const strength = getStrength(form.password)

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
              Book smarter.<br />Meet better.
            </h2>
            <p className="text-blue-200 text-sm leading-relaxed">
              Reserve meeting rooms in seconds. Real-time availability, zero conflicts.
            </p>
          </div>

          {/* Dots */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-1.5 bg-white rounded-full" />
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
          </div>

        </div>

        {/* ── Right panel ── */}
        <div className="flex-1 bg-white px-10 py-10">

          <h3 className="text-xl font-semibold text-gray-800 mb-1">
            Create your account
          </h3>
          <p className="text-sm text-gray-400 mb-7">
            Already have one?{' '}
            <Link to="/login" className="text-blue-600 font-medium hover:underline">
              Sign in instead
            </Link>
          </p>

          {/* API error */}
          {apiError && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-5">
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Full name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full h-10 border rounded-lg px-3 text-sm bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500
                  ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
              />
              {errors.name && (
                <p className="text-xs text-red-500 mt-1">{errors.name}</p>
              )}
            </div>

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
                className={`w-full h-10 border rounded-lg px-3 text-sm bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500
                  ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">{errors.email}</p>
              )}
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
                placeholder="Min. 8 characters"
                className={`w-full h-10 border rounded-lg px-3 text-sm bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500
                  ${errors.password ? 'border-red-400' : 'border-gray-200'}`}
              />

              {/* Strength bars */}
              {form.password && (
                <div className="flex gap-1 mt-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`flex-1 h-1 rounded-full transition-all
                        ${i <= strength ? strengthBar[strength] : 'bg-gray-200'}`}
                    />
                  ))}
                </div>
              )}
              {form.password && (
                <p className={`text-xs mt-1 ${strengthColor[strength]}`}>
                  {strengthLabel[strength]} password
                </p>
              )}
              {errors.password && (
                <p className="text-xs text-red-500 mt-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Confirm password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className={`w-full h-10 border rounded-lg px-3 text-sm bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500
                  ${errors.confirmPassword
                    ? 'border-red-400'
                    : form.confirmPassword && form.password === form.confirmPassword
                    ? 'border-green-400'
                    : 'border-gray-200'
                  }`}
              />
              {form.confirmPassword && form.password === form.confirmPassword && (
                <p className="text-xs text-green-600 mt-1">Passwords match ✓</p>
              )}
              {errors.confirmPassword && (
                <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Register