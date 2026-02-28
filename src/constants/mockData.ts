export const mockProfiles = [
  {
    id: '1',
    name: 'Sarah',
    age: 26,
    location: 'San Francisco, CA',
    occupation: 'Graphic Designer',
    bio: 'Adventure seeker and coffee enthusiast. Love exploring hidden gems in the city and weekend road trips. Looking for someone to share laughs and new experiences with! 🌟',
    photos: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=1000&fit=crop'
    ],
    interests: ['Photography', 'Travel', 'Coffee', 'Art', 'Yoga'],
    compatibility: 94
  },
  {
    id: '2',
    name: 'Emma',
    age: 24,
    location: 'Los Angeles, CA',
    occupation: 'Marketing Manager',
    bio: 'Foodie, bookworm, and beach lover. Passionate about sustainable living and trying new cuisines. Let\'s grab tacos and talk about our favorite books! 📚🌮',
    photos: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=800&h=1000&fit=crop'
    ],
    interests: ['Reading', 'Cooking', 'Beach', 'Sustainability', 'Wine'],
    compatibility: 89
  },
  {
    id: '3',
    name: 'Jessica',
    age: 28,
    location: 'New York, NY',
    occupation: 'Software Engineer',
    bio: 'Tech geek by day, DJ by night. Love electronic music, coding, and spontaneous dance parties. Seeking someone who can keep up with my energy! ⚡️🎵',
    photos: [
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=1000&fit=crop'
    ],
    interests: ['Music', 'Technology', 'Dancing', 'Gaming', 'Fitness'],
    compatibility: 87
  },
  {
    id: '4',
    name: 'Olivia',
    age: 27,
    location: 'Austin, TX',
    occupation: 'Yoga Instructor',
    bio: 'Namaste! 🧘‍♀️ Wellness advocate and nature lover. You\'ll find me hiking trails, at the farmers market, or teaching yoga. Looking for positive vibes and genuine connections.',
    photos: [
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=800&h=1000&fit=crop'
    ],
    interests: ['Yoga', 'Hiking', 'Meditation', 'Organic Food', 'Nature'],
    compatibility: 92
  },
  {
    id: '5',
    name: 'Sophia',
    age: 25,
    location: 'Seattle, WA',
    occupation: 'Architect',
    bio: 'Design thinker with a passion for creating beautiful spaces. Coffee addict who loves rainy days, indie music, and deep conversations. Let\'s design our future together! ☕️🏗️',
    photos: [
      'https://images.unsplash.com/photo-1479936343636-73cdc5aae0c3?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1515077678510-ce3bdf418862?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=800&h=1000&fit=crop'
    ],
    interests: ['Architecture', 'Design', 'Coffee', 'Music', 'Art'],
    compatibility: 91
  }
]

export const mockMatches = [
  {
    id: '1',
    name: 'Sarah',
    age: 26,
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    lastMessage: 'Hey! Would love to grab coffee sometime ☕',
    lastMessageTime: '2m ago',
    isOnline: true,
    isNew: true
  },
  {
    id: '2',
    name: 'Emma',
    age: 24,
    photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
    lastMessage: 'That sounds amazing! When are you free?',
    lastMessageTime: '1h ago',
    isOnline: true,
    isNew: true
  },
  {
    id: '3',
    name: 'Jessica',
    age: 28,
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
    lastMessage: 'Thanks for the recommendation!',
    lastMessageTime: '3h ago',
    isOnline: false,
    isNew: false
  },
  {
    id: '4',
    name: 'Olivia',
    age: 27,
    photo: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400&h=400&fit=crop',
    lastMessage: 'See you tomorrow! 😊',
    lastMessageTime: '1d ago',
    isOnline: false,
    isNew: false
  }
]

export const mockMessages = [
  {
    id: '1',
    text: 'Hey! I saw you like hiking too 🏔️',
    sender: 'them',
    timestamp: '10:30 AM'
  },
  {
    id: '2',
    text: 'Yes! I love exploring new trails. Have you been to Muir Woods?',
    sender: 'me',
    timestamp: '10:32 AM'
  },
  {
    id: '3',
    text: 'Oh yes! It\'s beautiful there. We should definitely go together sometime!',
    sender: 'them',
    timestamp: '10:35 AM'
  },
  {
    id: '4',
    text: 'That would be amazing! I know a great trail that leads to a waterfall',
    sender: 'me',
    timestamp: '10:37 AM'
  }
]
