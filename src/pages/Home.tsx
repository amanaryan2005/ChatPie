import { useNavigate } from 'react-router-dom'
import { Heart, Sparkles, MessageCircle, Users, Shield, Zap, LogIn } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export default function Home() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const features = [
    {
      icon: Sparkles,
      title: 'Smart Matching',
      description: 'AI-powered compatibility algorithm finds your perfect match'
    },
    {
      icon: MessageCircle,
      title: 'Real-Time Chat',
      description: 'Connect instantly with seamless messaging experience'
    },
    {
      icon: Shield,
      title: 'Verified Profiles',
      description: 'Photo verification ensures authentic connections'
    },
    {
      icon: Zap,
      title: 'Instant Matches',
      description: 'Get notified when someone likes you back'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <header className="flex items-center justify-between mb-20">
            <div className="flex items-center gap-3">
              <img 
                src="https://cdn-ai.onspace.ai/onspace/project/uploads/MPHpjGDDNtx58ARf2GkAAC/cropped_circle_image.png" 
                alt="ChatPie Logo" 
                className="w-12 h-12 object-contain"
              />
              <span className="text-2xl font-bold text-foreground">ChatPie</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
              {user ? (
                <button 
                  onClick={() => navigate('/discover')}
                  className="btn-ghost"
                >
                  Go to App
                </button>
              ) : (
                <button 
                  onClick={() => navigate('/auth')}
                  className="btn-ghost"
                >
                  Sign In
                </button>
              )}
            </nav>
          </header>

          {/* Hero Content */}
          <div className="text-center max-w-4xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 animate-scale-in">
              <Heart className="w-4 h-4 text-primary animate-heart-beat" />
              <span className="text-sm font-medium text-muted-foreground">Over 10,000+ successful matches</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Where Hearts{' '}
              <span className="text-gradient">Connect</span>
              <br />& Love Blossoms
            </h1>

            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Discover meaningful connections with our advanced compatibility matching. 
              Find someone who truly understands you.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {user ? (
                <button 
                  onClick={() => navigate('/discover')}
                  className="btn-primary w-full sm:w-auto group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Go to Discover
                    <Heart className="w-5 h-5 group-hover:animate-heart-beat" />
                  </span>
                  <div className="absolute inset-0 shimmer"></div>
                </button>
              ) : (
                <>
                  <button 
                    onClick={() => navigate('/auth')}
                    className="btn-primary w-full sm:w-auto group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Start Your Journey
                      <Heart className="w-5 h-5 group-hover:animate-heart-beat" />
                    </span>
                    <div className="absolute inset-0 shimmer"></div>
                  </button>
                  <button 
                    onClick={() => navigate('/auth')}
                    className="btn-ghost w-full sm:w-auto flex items-center gap-2"
                  >
                    <LogIn className="w-5 h-5" />
                    Sign In
                  </button>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-gradient mb-2">10K+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gradient mb-2">95%</div>
                <div className="text-sm text-muted-foreground">Match Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gradient mb-2">4.9</div>
                <div className="text-sm text-muted-foreground">User Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="text-gradient">ChatPie</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced features designed to help you find meaningful connections
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="glass-card-hover p-8 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-2xl gradient-romantic flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Find Love in <span className="text-gradient">3 Simple Steps</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full gradient-romantic flex items-center justify-center text-3xl font-bold text-white mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4">Create Profile</h3>
              <p className="text-muted-foreground">
                Share your interests, photos, and what makes you unique
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full gradient-romantic flex items-center justify-center text-3xl font-bold text-white mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4">Discover Matches</h3>
              <p className="text-muted-foreground">
                Swipe through compatible profiles and find your perfect match
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full gradient-romantic flex items-center justify-center text-3xl font-bold text-white mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4">Start Chatting</h3>
              <p className="text-muted-foreground">
                Connect instantly when you both like each other
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12 md:p-16 rounded-3xl relative overflow-hidden">
            <div className="absolute inset-0 gradient-romantic opacity-10"></div>
            <div className="relative z-10">
              <Users className="w-16 h-16 mx-auto mb-6 text-primary" />
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Find Your <span className="text-gradient">Perfect Match</span>?
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of happy couples who found love on ChatPie
              </p>
              <button 
                onClick={() => navigate(user ? '/discover' : '/auth')}
                className="btn-primary text-lg"
              >
                Get Started For Free
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <img 
              src="https://cdn-ai.onspace.ai/onspace/project/uploads/MPHpjGDDNtx58ARf2GkAAC/cropped_circle_image.png" 
              alt="ChatPie Logo" 
              className="w-8 h-8 object-contain"
            />
            <span className="text-xl font-bold">ChatPie</span>
          </div>
          <p className="text-muted-foreground mb-4">
            Where hearts connect & love blossoms
          </p>
          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact Us</a>
          </div>
          <p className="text-sm text-muted-foreground mt-8">
            © 2025 ChatPie. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
