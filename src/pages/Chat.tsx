import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Send, Image, Smile, MoreVertical, Heart, Phone, Video } from 'lucide-react'
import { mockMatches, mockMessages } from '../constants/mockData'

export default function Chat() {
  const { matchId } = useParams()
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState(mockMessages)

  const match = mockMatches.find(m => m.id === matchId)

  if (!match) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Match not found</h2>
          <button onClick={() => navigate('/matches')} className="btn-primary">
            Back to Matches
          </button>
        </div>
      </div>
    )
  }

  const handleSend = () => {
    if (!message.trim()) return

    const newMessage = {
      id: String(messages.length + 1),
      text: message,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages([...messages, newMessage])
    setMessage('')

    // Simulate response
    setTimeout(() => {
      const response = {
        id: String(messages.length + 2),
        text: "Thanks for your message! 😊",
        sender: 'them',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, response])
    }, 2000)
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-background via-accent/20 to-background">
      {/* Header */}
      <div className="glass-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/matches')}
                className="w-10 h-10 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={match.photo}
                    alt={match.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {match.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></div>
                  )}
                </div>
                <div>
                  <h2 className="font-bold text-lg">{match.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {match.isOnline ? 'Active now' : 'Active 2h ago'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
                <Phone className="w-5 h-5 text-primary" />
              </button>
              <button className="w-10 h-10 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
                <Video className="w-5 h-5 text-primary" />
              </button>
              <button className="w-10 h-10 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Match Notification */}
          <div className="text-center mb-8">
            <div className="glass-card rounded-2xl p-6 inline-block">
              <div className="w-16 h-16 gradient-romantic rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">You matched with {match.name}!</h3>
              <p className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Message List */}
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] ${msg.sender === 'me' ? 'order-2' : 'order-1'}`}>
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      msg.sender === 'me'
                        ? 'gradient-romantic text-white rounded-br-sm'
                        : 'glass-card rounded-bl-sm'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                  <p className={`text-xs text-muted-foreground mt-1 ${msg.sender === 'me' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="glass-card border-t border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
              <Image className="w-5 h-5 text-primary" />
            </button>
            
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={`Message ${match.name}...`}
                className="w-full px-4 py-3 rounded-full glass-card border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
                <Smile className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            <button
              onClick={handleSend}
              disabled={!message.trim()}
              className="w-12 h-12 rounded-full gradient-romantic flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
