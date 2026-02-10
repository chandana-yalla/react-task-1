import { useState } from 'react'

function SearchForm({ onSearch, loading }) {
  const [username, setUsername] = useState('')
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username.trim()) {
      onSearch(username.trim())
      setUsername('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex gap-2 sm:gap-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Enter GitHub username..."
            className={`w-full px-4 sm:px-5 py-3 sm:py-4 rounded-xl bg-slate-800/50 text-white placeholder-slate-500 border-2 transition duration-300 backdrop-blur-sm focus:outline-none ${
              focused
                ? 'border-blue-500 bg-slate-800/80 shadow-lg shadow-blue-500/20'
                : 'border-slate-700 hover:border-slate-600'
            }`}
            disabled={loading}
          />
          {focused && (
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-purple-500/0 pointer-events-none"></div>
          )}
        </div>
        <button
          type="submit"
          disabled={loading || !username.trim()}
          className={`px-6 sm:px-8 py-3 sm:py-4 font-medium rounded-xl transition duration-300 cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            loading || !username.trim()
              ? 'bg-slate-700/50 text-slate-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 active:scale-95'
          }`}
        >
          <span>{loading ? 'Searching' : 'Search'}</span>
          {!loading && <span className="text-lg">🔍</span>}
          {loading && <span className="animate-spin">⟳</span>}
        </button>
      </div>
    </form>
  )
}

export default SearchForm

