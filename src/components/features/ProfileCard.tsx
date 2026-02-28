import { MapPin, Briefcase, GraduationCap, Info } from 'lucide-react'

interface Profile {
  id: string
  name: string
  age: number
  location: string
  occupation: string
  bio: string
  photos: string[]
  interests: string[]
  compatibility: number
}

interface ProfileCardProps {
  profile: Profile
  swipeDirection: 'left' | 'right' | null
}

export default function ProfileCard({ profile, swipeDirection }: ProfileCardProps) {
  return (
    <div 
      className={`card-profile transition-all duration-500 ${
        swipeDirection === 'left' ? 'animate-swipe-left' : 
        swipeDirection === 'right' ? 'animate-swipe-right' : ''
      }`}
    >
      {/* Main Photo */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={profile.photos[0]}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

        {/* Compatibility Badge */}
        <div className="absolute top-4 right-4 px-4 py-2 rounded-full glass-card backdrop-blur-xl border border-white/20">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-white font-bold text-sm">{profile.compatibility}% Match</span>
          </div>
        </div>

        {/* Profile Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h2 className="text-3xl font-bold mb-2">{profile.name}, {profile.age}</h2>
          
          <div className="flex flex-col gap-2 mb-4">
            <div className="flex items-center gap-2 text-white/90">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{profile.location}</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <Briefcase className="w-4 h-4" />
              <span className="text-sm">{profile.occupation}</span>
            </div>
          </div>

          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
            <Info className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Additional Info */}
      <div className="p-6 space-y-4">
        {/* Bio */}
        <div>
          <h3 className="font-bold text-lg mb-2">About</h3>
          <p className="text-muted-foreground leading-relaxed">{profile.bio}</p>
        </div>

        {/* Interests */}
        <div>
          <h3 className="font-bold text-lg mb-3">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {profile.interests.map((interest, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-gradient-romantic-light text-sm font-medium"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Photo Gallery */}
        {profile.photos.length > 1 && (
          <div>
            <h3 className="font-bold text-lg mb-3">More Photos</h3>
            <div className="grid grid-cols-3 gap-2">
              {profile.photos.slice(1).map((photo, index) => (
                <div key={index} className="aspect-square rounded-xl overflow-hidden">
                  <img
                    src={photo}
                    alt={`${profile.name} ${index + 2}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
