import { useState } from 'react'
import SearchForm from './components/SearchForm'
import UserProfile from './components/UserProfile'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (username) => {
    setLoading(true)
    setError(null)
    setUser(null)

    try {
      const response = await fetch(`https://api.github.com/users/${username}`)
      if (!response.ok) {
        throw new Error('User not found')
      }
      const data = await response.json()
      setUser(data)
    } catch (err) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 py-12 px-4 sm:py-16 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse" style={{animationDelay: '1s'}}></div>
      
      <div className="max-w-md mx-auto relative z-10">
        {/* Header with animations */}
        <div className="text-center mb-8 sm:mb-12 animate-fadeIn">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-1 w-8 bg-gradient-to-r from-blue-500 to-transparent"></div>
            <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">GitHub Search</h1>
            <div className="h-1 w-8 bg-gradient-to-l from-purple-500 to-transparent"></div>
          </div>
          <p className="text-slate-400 text-sm sm:text-base mt-3">Discover profiles, followers, and repositories</p>
        </div>

        {/* Search Form */}
        <div className="animate-slideUp" style={{animationDelay: '0.1s'}}>
          <SearchForm onSearch={handleSearch} loading={loading} />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl backdrop-blur-sm animate-slideDown">
            <div className="flex items-start gap-3">
              <div className="text-red-500 text-xl mt-0.5">⚠️</div>
              <div>
                <p className="text-red-300 font-semibold">Search Error</p>
                <p className="text-red-200/80 text-sm mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading Spinner */}
        {loading && (
          <div className="mt-8 flex flex-col items-center justify-center gap-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-spin" style={{animationDuration: '3s'}}></div>
              <div className="absolute inset-2 bg-slate-900 rounded-full"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              </div>
            </div>
            <p className="text-slate-400 text-sm animate-pulse">Fetching profile...</p>
          </div>
        )}

        {/* Profile Display */}
        {user && !loading && (
          <div className="animate-slideUp" style={{animationDelay: '0.2s'}}>
            <UserProfile user={user} />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
