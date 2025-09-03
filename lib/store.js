import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Authentication store - нэвтрэх эрх удирдах
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      // Хэрэглэгч нэвтрэх
      login: (userData) => set({ 
        user: userData, 
        isAuthenticated: true 
      }),
      
      // Хэрэглэгч гарах
      logout: () => set({ 
        user: null, 
        isAuthenticated: false 
      }),
    }),
    {
      name: 'auth-storage', // localStorage key
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
)

// Blog store - блог нийтлэлүүд удирдах
export const useBlogStore = create((set, get) => ({
  posts: [],
  loading: false,
  error: null,
  
  // Нийтлэлүүд авах
  fetchPosts: async () => {
    set({ loading: true, error: null })
    try {
      const response = await fetch('/api/posts', { cache: 'no-store' })
      if (!response.ok) throw new Error('Нийтлэлүүд авахад алдаа гарлаа')
      const data = await response.json()
      // API нь { posts: [...], total: ..., page: ..., totalPages: ... } объект буцаадаг
      const uniqueById = {}
      const deduped = (data.posts || []).filter(post => {
        if (uniqueById[post.id]) return false
        uniqueById[post.id] = true
        return true
      })
      set({ posts: deduped, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  },
  
  // Нэг нийтлэл авах
  fetchPost: async (id) => {
    set({ loading: true, error: null })
    try {
      const response = await fetch(`/api/posts/${id}`)
      if (!response.ok) throw new Error('Нийтлэл олохгүй байна')
      const post = await response.json()
      set({ loading: false })
      return post
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },
  
  // Шинэ нийтлэл нэмэх
  createPost: async (postData) => {
    set({ loading: true, error: null })
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData)
      })
      if (!response.ok) throw new Error('Нийтлэл нэмэхэд алдаа гарлаа')
      const newPost = await response.json()
      set(state => ({
        posts: [newPost, ...state.posts.filter(p => p.id !== newPost.id)],
        loading: false
      }))
      return newPost
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },
  
  // Нийтлэл засах
  updatePost: async (id, postData) => {
    set({ loading: true, error: null })
    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData)
      })
      if (!response.ok) throw new Error('Нийтлэл засварлахад алдаа гарлаа')
      const updatedPost = await response.json()
      set(state => ({
        posts: state.posts.map(post => 
          post.id === id ? updatedPost : post
        ),
        loading: false
      }))
      return updatedPost
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },
  
  // Нийтлэл устгах
  deletePost: async (id) => {
    set({ loading: true, error: null })
    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Нийтлэл устгахад алдаа гарлаа')
      set(state => ({
        posts: state.posts.filter(post => post.id !== id),
        loading: false
      }))
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  }
}))
