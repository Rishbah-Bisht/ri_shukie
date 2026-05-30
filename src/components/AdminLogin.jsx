import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Compare password with default
    const savedPassword = localStorage.getItem('portfolio_admin_password') || 'admin123'
    if (password === savedPassword) {
      onLogin()
    } else {
      setError('INVALID PASSWORD')
      setPassword('')
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-gray-900 flex flex-col items-center justify-center px-5 font-inter">
      {/* Back button */}
      <Link
        to="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-gray-400 hover:text-gray-900 transition-colors duration-200"
      >
        <ArrowLeft size={14} />
        BACK TO PORTFOLIO
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white backdrop-blur-md border border-gray-200 rounded-2xl p-8 md:p-10 shadow-xl relative overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute -top-12 -right-12 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />

        {/* Lock icon */}
        <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-accent/20">
          <Lock className="text-accent" size={24} />
        </div>

        <h2 className="text-center text-xl md:text-2xl font-semibold tracking-widest uppercase mb-2">
          ADMIN ACCESS
        </h2>
        <p className="text-center text-[10px] md:text-xs font-semibold tracking-widest uppercase text-gray-400 mb-8">
          ENTER PASSWORD TO MANAGE PORTFOLIO
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError('')
              }}
              placeholder="ENTER PASSWORD"
              className="w-full bg-gray-50 border border-gray-200 rounded-lg py-4 pl-4 pr-12 text-sm font-semibold tracking-widest uppercase text-gray-900 placeholder:text-gray-400 focus:border-accent focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900 transition-colors"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-red-500 text-center"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            className="w-full bg-accent text-white font-semibold py-4 rounded-lg text-sm tracking-widest uppercase hover:bg-accent/90 transition-colors duration-200 mt-2 cursor-pointer flex items-center justify-center gap-2"
          >
            ENTER DASHBOARD
          </button>
        </form>

       
      </motion.div>
    </div>
  )
}
