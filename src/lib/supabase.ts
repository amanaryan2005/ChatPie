import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})

export type Database = {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string
          username: string | null
          email: string
        }
      }
      profiles: {
        Row: {
          id: string
          user_id: string
          name: string
          age: number
          location: string
          occupation: string | null
          education: string | null
          bio: string | null
          interests: string[]
          photos: string[]
          main_photo: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          age: number
          location: string
          occupation?: string | null
          education?: string | null
          bio?: string | null
          interests?: string[]
          photos?: string[]
          main_photo?: string | null
          is_active?: boolean
        }
        Update: {
          name?: string
          age?: number
          location?: string
          occupation?: string | null
          education?: string | null
          bio?: string | null
          interests?: string[]
          photos?: string[]
          main_photo?: string | null
          is_active?: boolean
        }
      }
      likes: {
        Row: {
          id: string
          liker_id: string
          liked_id: string
          created_at: string
        }
      }
      matches: {
        Row: {
          id: string
          user1_id: string
          user2_id: string
          created_at: string
        }
      }
      messages: {
        Row: {
          id: string
          match_id: string
          sender_id: string
          content: string
          is_read: boolean
          created_at: string
        }
        Insert: {
          match_id: string
          sender_id: string
          content: string
        }
      }
      swipes: {
        Row: {
          id: string
          swiper_id: string
          swiped_id: string
          direction: 'left' | 'right' | 'super'
          created_at: string
        }
      }
    }
  }
}
