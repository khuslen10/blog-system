import { useAuthStore } from '@/lib/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

// Custom hook - Authentication удирдах
export const useAuth = () => {
  const { user, isAuthenticated, login, logout } = useAuthStore()
  const router = useRouter()

  // Хэрэглэгч нэвтрэх
  const signIn = (userData) => {
    console.log('🔐 Нэвтрэх:', userData)
    login(userData)
  }

  // Хэрэглэгч гарах
  const signOut = () => {
    console.log('🚪 Гарах хийж байна...')
    logout()
    // localStorage-ийг цэвэрлэх
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth-storage')
      console.log('🗑️ localStorage цэвэрлэгдлээ')
    }
    router.push('/')
  }

  // Хамгаалалттай хуудас руу шилжих
  const requireAuth = (redirectTo = '/') => {
    if (!isAuthenticated) {
      router.push(redirectTo)
      return false
    }
    return true
  }

  return {
    user,
    isAuthenticated,
    signIn,
    signOut,
    requireAuth
  }
}

// Custom hook - Protected route удирдах
export const useProtectedRoute = (redirectTo = '/') => {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push(redirectTo)
    }
  }, [isAuthenticated, router, redirectTo])

  return isAuthenticated
}
