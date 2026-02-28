import { Heart, MessageCircle, User, Compass } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Navigation() {
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = [
    { icon: Compass, label: 'Discover', path: '/discover' },
    { icon: Heart, label: 'Matches', path: '/matches' },
    { icon: MessageCircle, label: 'Chat', path: '/chat' },
    { icon: User, label: 'Profile', path: '/profile' },
  ]

  const isActive = (path: string) => {
    if (path === '/chat') {
      return location.pathname.startsWith('/chat')
    }
    return location.pathname === path
  }

  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <img 
              src="https://cdn-ai.onspace.ai/onspace/project/uploads/MPHpjGDDNtx58ARf2GkAAC/cropped_circle_image.png" 
              alt="ChatPie" 
              className="w-8 h-8 object-contain"
            />
            <span className="font-bold text-xl hidden sm:block">ChatPie</span>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.path)
              
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`relative px-4 py-2 rounded-full transition-all ${
                    active 
                      ? 'text-primary' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className={`w-5 h-5 ${active ? 'animate-heart-beat' : ''}`} />
                    <span className={`hidden sm:block text-sm font-medium ${active ? 'font-bold' : ''}`}>
                      {item.label}
                    </span>
                  </div>
                  {active && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 gradient-romantic rounded-full"></div>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
