import { MapPin, Link as LinkIcon, Users, BookOpen, Github } from 'lucide-react'

function UserProfile({ user }) {
  return (
    <div className="mt-10 sm:mt-12 group">
      {/* Outer glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500 -z-10"></div>
      
      <div className="bg-gradient-to-b from-slate-800/80 to-slate-900/50 backdrop-blur-xl rounded-2xl overflow-hidden border border-slate-700/50 hover:border-slate-600/50 transition duration-300 shadow-2xl">
        {/* Animated Header with Avatar */}
        <div className="relative h-32 sm:h-40 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 overflow-hidden">
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-transparent opacity-50 animate-pulse"></div>
          
          {/* Avatar */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
            <div className="relative">
              <img
                src={user.avatar_url}
                alt={user.name || user.login}
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-slate-900 object-cover shadow-2xl ring-4 ring-purple-500/30 hover:ring-purple-500/50 transition duration-300"
              />
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="pt-24 sm:pt-28 px-6 sm:px-8 pb-6 sm:pb-8">
          {/* User Info */}
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1 truncate">
              {user.name || user.login}
            </h2>
            <p className="text-slate-400 mb-4 text-sm sm:text-base">@{user.login}</p>

            {user.bio && (
              <p className="text-slate-300 mb-4 leading-relaxed text-sm sm:text-base">{user.bio}</p>
            )}

            {/* Location and Blog */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-slate-300 text-sm mb-4">
              {user.location && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-700/50 rounded-full">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span>{user.location}</span>
                </div>
              )}

              {user.blog && (
                <a
                  href={user.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-700/50 rounded-full hover:bg-slate-600/50 transition truncate"
                  title={user.blog}
                >
                  <LinkIcon className="w-4 h-4 text-purple-400" />
                  <span className="truncate text-blue-400 hover:text-blue-300">{user.blog.replace('https://', '').replace('http://', '')}</span>
                </a>
              )}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {/* Followers */}
            <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 rounded-xl p-3 sm:p-4 text-center hover:border-blue-500/40 transition group/stat">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-5 h-5 text-blue-400 group-hover/stat:scale-110 transition" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {user.followers > 999 ? `${(user.followers/1000).toFixed(1)}k` : user.followers}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">
                Followers
              </div>
            </div>

            {/* Following */}
            <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20 rounded-xl p-3 sm:p-4 text-center hover:border-purple-500/40 transition group/stat">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-5 h-5 text-purple-400 group-hover/stat:scale-110 transition" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {user.following > 999 ? `${(user.following/1000).toFixed(1)}k` : user.following}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">
                Following
              </div>
            </div>

            {/* Repositories */}
            <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/20 rounded-xl p-3 sm:p-4 text-center hover:border-green-500/40 transition group/stat">
              <div className="flex items-center justify-center mb-2">
                <BookOpen className="w-5 h-5 text-green-400 group-hover/stat:scale-110 transition" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {user.public_repos > 999 ? `${(user.public_repos/1000).toFixed(1)}k` : user.public_repos}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">
                Repos
              </div>
            </div>
          </div>

          {/* GitHub Link Button */}
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 sm:py-4 px-4 rounded-xl transition duration-300 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 active:scale-95"
          >
            <Github className="w-5 h-5" />
            <span>View on GitHub</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default UserProfile

