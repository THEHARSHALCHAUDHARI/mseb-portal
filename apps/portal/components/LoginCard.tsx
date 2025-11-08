'use client'

import { useState } from 'react'

export default function LoginCard() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle login logic here
    console.log('Login attempted', { username, password })
  }

  return (
    <div className="bg-primary text-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="material-icons">login</span>
        Members Login
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded border-0 bg-white/20 placeholder-white/70 focus:ring-2 focus:ring-white px-3 py-2"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded border-0 bg-white/20 placeholder-white/70 focus:ring-2 focus:ring-white px-3 py-2"
        />
        <button
          type="submit"
          className="w-full bg-white text-primary font-bold py-2 px-4 rounded hover:bg-gray-200 transition-colors"
        >
          Login
        </button>
      </form>
    </div>
  )
}