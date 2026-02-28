import { Camera, MapPin, Briefcase, GraduationCap, Heart, Settings, LogOut, Edit } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../lib/auth'
import Navigation from '../components/layout/Navigation'
import { useAuth } from '../hooks/useAuth'

export default function Profile() {
  const navigate = useNavigate()
  const { user } = useAuth()
  
  const handleLogout = async () => {
    try {
      await authService.signOut()
      navigate('/')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const userProfile = {
    name: 'Alex Johnson',
    age: 28,
    location: 'San Francisco, CA',
    occupation: 'Product Designer',
    education: 'Stanford University',
    bio: 'Love hiking, coffee, and deep conversations. Looking for someone to explore the city with! 🌆',
    interests: ['Travel', 'Photography', 'Hiking', 'Coffee', 'Art', 'Music'],
    photos: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=1000&fit=crop'
    ]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Profile</h1>
          <div className="flex gap-2">
            <button className="btn-ghost px-4 py-2 text-sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </button>
          </div>
        </div>

        {/* Profile Photos */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {userProfile.photos.map((photo, index) => (
            <div key={index} className="relative aspect-[3/4] rounded-2xl overflow-hidden group">
              <img
                src={photo}
                alt={`Profile ${index + 1}`}
                className="w-full h-full object-cover"
              />
              {index === 0 && (
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full gradient-romantic text-white text-xs font-medium">
                  Main Photo
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Camera className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Profile Info */}
        <div className="glass-card rounded-3xl p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">{userProfile.name}, {userProfile.age}</h2>
              <div className="flex flex-col gap-2 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{userProfile.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span>{userProfile.occupation}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>{userProfile.education}</span>
                </div>
              </div>
            </div>
            <button className="w-10 h-10 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
              <Edit className="w-5 h-5" />
            </button>
          </div>

          <div className="border-t border-border pt-6 mb-6">
            <h3 className="font-bold text-lg mb-3">About Me</h3>
            <p className="text-muted-foreground leading-relaxed">{userProfile.bio}</p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-3">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {userProfile.interests.map((interest, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full glass-card text-sm font-medium hover:scale-105 transition-transform"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-gradient mb-2">124</div>
            <div className="text-sm text-muted-foreground">Likes Given</div>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-gradient mb-2">87</div>
            <div className="text-sm text-muted-foreground">Likes Received</div>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-gradient mb-2">32</div>
            <div className="text-sm text-muted-foreground">Matches</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button className="w-full glass-card rounded-2xl p-4 flex items-center justify-between hover:scale-[1.02] transition-transform">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-bold">Get ChatPie Premium</div>
                <div className="text-sm text-muted-foreground">Unlock all features</div>
              </div>
            </div>
            <div className="px-4 py-2 rounded-full gradient-romantic text-white text-sm font-medium">
              Upgrade
            </div>
          </button>

          <button onClick={handleLogout} className="w-full glass-card rounded-2xl p-4 flex items-center gap-3 hover:scale-[1.02] transition-transform text-destructive">
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
              <LogOut className="w-5 h-5" />
            </div>
            <span className="font-bold">Log Out</span>
          </button>
        </div>
      </div>
    </div>
  )
}
