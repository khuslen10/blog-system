'use client'

import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'
import Link from 'next/link'

export default function Navigation() {
  const { user, isAuthenticated, signOut } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Debug мэдээлэл
  console.log('🧭 Navigation - isAuthenticated:', isAuthenticated, 'user:', user)
  console.log('👤 User name:', user?.name)
  console.log('📧 User email:', user?.email)

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" href="/">
          📝 Блог Систем
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" href="/">
                Нүүр хуудас
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/about">
                Бидний тухай
              </Link>
            </li>
          </ul>
          
          <ul className="navbar-nav">
            {isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" href="/create">
                    Нийтлэл нэмэх
                  </Link>
                </li>
                <li className="nav-item dropdown">
                  <a 
                    className="nav-link dropdown-toggle" 
                    href="#" 
                    role="button" 
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    id="userDropdown"
                  >
                    👤 {user?.name || 'Хэрэглэгч'}
                  </a>
                  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                    <li>
                      <h6 className="dropdown-header">👋 Сайн байна уу, {user?.name}!</h6>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <Link className="dropdown-item" href="/profile">
                        👤 Профайл
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" href="/create">
                        ✏️ Нийтлэл нэмэх
                      </Link>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button 
                        className="dropdown-item text-danger fw-bold" 
                        onClick={(e) => {
                          e.preventDefault()
                          console.log('🚪 Logout товчлуур дарагдлаа')
                          signOut()
                        }}
                        style={{ cursor: 'pointer' }}
                      >
                        🚪 Гарах
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" href="/login">
                    Нэвтрэх
                  </Link>
                </li>
                <li className="nav-item ms-2">
                  <Link className="nav-link" href="/register">
                    Бүртгэл үүсгэх
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}
