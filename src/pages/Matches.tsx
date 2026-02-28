import { Heart, MessageCircle, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navigation from '../components/layout/Navigation'
import { mockMatches } from '../constants/mockData'

export default function Matches() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Your Matches</h1>
          <p className="text-muted-foreground">People who liked you back</p>
        </div>

        {/* New Matches Section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">New Matches</h2>
            <span className="px-2 py-1 rounded-full text-xs font-medium gradient-romantic text-white">
              {mockMatches.filter(m => m.isNew).length}
            </span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mockMatches.filter(m => m.isNew).map((match) => (
              <div
                key={match.id}
                onClick={() => navigate(`/chat/${match.id}`)}
                className="glass-card-hover rounded-2xl overflow-hidden cursor-pointer group"
              >
                <div className="relative aspect-[3/4]">
                  <img
                    src={match.photo}
                    alt={match.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-bold text-lg">{match.name}</h3>
                    <p className="text-white/80 text-sm">{match.age} years old</p>
                  </div>
                  <div className="absolute top-3 right-3 w-3 h-3 bg-primary rounded-full border-2 border-white animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Matches Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">All Matches</h2>
          </div>

          <div className="space-y-3">
            {mockMatches.map((match) => (
              <div
                key={match.id}
                onClick={() => navigate(`/chat/${match.id}`)}
                className="glass-card rounded-2xl p-4 hover:scale-[1.02] transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={match.photo}
                      alt={match.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    {match.isOnline && (
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-card"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg">{match.name}, {match.age}</h3>
                      {match.isNew && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-primary text-white">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {match.lastMessage}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    {match.lastMessageTime && (
                      <span className="text-xs text-muted-foreground">
                        {match.lastMessageTime}
                      </span>
                    )}
                    <button className="w-10 h-10 rounded-full gradient-romantic flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {mockMatches.length === 0 && (
          <div className="text-center py-20">
            <Heart className="w-20 h-20 text-muted mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-4">No matches yet</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Start swiping to find your perfect match!
            </p>
            <button onClick={() => navigate('/discover')} className="btn-primary">
              Start Swiping
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
