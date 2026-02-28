import { useState } from 'react'
import { Heart, X, Star, MapPin, Briefcase, Info, Settings, MessageCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navigation from '../components/layout/Navigation'
import ProfileCard from '../components/features/ProfileCard'
import { mockProfiles } from '../constants/mockData'

export default function Discover() {
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null)

  const currentProfile = mockProfiles[currentIndex]

  const handleSwipe = (direction: 'left' | 'right') => {
    setSwipeDirection(direction)
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % mockProfiles.length)
      setSwipeDirection(null)
    }, 500)

    if (direction === 'right') {
      console.log('Liked:', currentProfile.name)
    }
  }

  if (!currentProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
        <Navigation />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <div className="text-center">
            <Heart className="w-20 h-20 text-primary mx-auto mb-6 animate-heart-beat" />
            <h2 className="text-3xl font-bold mb-4">No More Profiles</h2>
            <p className="text-muted-foreground mb-8">Check back later for new matches!</p>
            <button onClick={() => setCurrentIndex(0)} className="btn-primary">
              Start Over
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      <Navigation />
      
      <div className="max-w-md mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Discover</h1>
            <p className="text-muted-foreground">Find your perfect match</p>
          </div>
          <button className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:scale-105 transition-transform">
            <Settings className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Profile Card */}
        <div className="relative mb-8">
          <ProfileCard 
            profile={currentProfile} 
            swipeDirection={swipeDirection}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <button
            onClick={() => handleSwipe('left')}
            className="w-16 h-16 rounded-full bg-card border-2 border-destructive/30 flex items-center justify-center hover:scale-110 hover:bg-destructive/10 transition-all active:scale-95 shadow-lg"
          >
            <X className="w-8 h-8 text-destructive" />
          </button>

          <button
            className="w-14 h-14 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center hover:scale-110 hover:bg-primary/10 transition-all active:scale-95 shadow-lg"
          >
            <Star className="w-6 h-6 text-primary" />
          </button>

          <button
            onClick={() => handleSwipe('right')}
            className="w-16 h-16 rounded-full gradient-romantic flex items-center justify-center hover:scale-110 transition-all active:scale-95 shadow-xl"
          >
            <Heart className="w-8 h-8 text-white" />
          </button>
        </div>

        {/* Quick Info */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-4">Quick Tips</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <Heart className="w-4 h-4 text-primary" />
              <span>Swipe right or tap the heart to like</span>
            </div>
            <div className="flex items-center gap-3">
              <X className="w-4 h-4 text-destructive" />
              <span>Swipe left or tap the X to pass</span>
            </div>
            <div className="flex items-center gap-3">
              <Star className="w-4 h-4 text-primary" />
              <span>Send a Super Like to stand out</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
