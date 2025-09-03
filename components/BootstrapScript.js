'use client'

import { useEffect } from 'react'

export default function BootstrapScript() {
  useEffect(() => {
    // Bootstrap JavaScript-ийг динамик ачаалах
    const loadBootstrap = async () => {
      try {
        // Bootstrap JavaScript-ийг динамик import хийх
        await import('bootstrap/dist/js/bootstrap.bundle.min.js')
        console.log('Bootstrap JavaScript амжилттай ачаалагдлаа')
      } catch (error) {
        console.error('Bootstrap JavaScript ачаалахад алдаа гарлаа:', error)
      }
    }

    loadBootstrap()
  }, [])

  return null // Энэ компонент юу ч render хийхгүй
}

