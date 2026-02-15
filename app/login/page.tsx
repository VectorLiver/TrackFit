'use client'
import { useState } from 'react'
import { createClient } from '@/utils/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (type: 'login' | 'signup') => {
    setLoading(true)
    let error = null

    if (type === 'signup') {
      const { error: signUpError } = await supabase.auth.signUp({ 
        email, 
        password 
      })
      error = signUpError
      if (!error) alert('Account created! You can now log in.')
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({ 
        email, 
        password 
      })
      error = signInError
      if (!error) router.push('/') // Redirect to dashboard
    }

    if (error) alert(error.message)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4">
      <div className="w-full max-w-sm bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">Welcome Back</h1>
        
        <div className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-gray-800 border border-gray-700 text-white p-3 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-gray-800 border border-gray-700 text-white p-3 rounded-lg focus:outline-none focus:border-blue-500"
          />
          
          <button
            onClick={() => handleLogin('login')}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all"
          >
            {loading ? 'Processing...' : 'Log In'}
          </button>
          
          <button
            onClick={() => handleLogin('signup')}
            disabled={loading}
            className="text-gray-400 hover:text-white text-sm mt-2"
          >
            Don't have an account? <span className="underline">Sign Up</span>
          </button>
        </div>
      </div>
    </div>
  )
}