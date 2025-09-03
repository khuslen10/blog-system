'use client'

import Navigation from '@/components/Navigation'
import { useAuth } from '@/hooks/useAuth'

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuth()

  return (
    <div>
      <Navigation />
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-header bg-dark text-white">
                <h2 className="card-title mb-0">👤 Хэрэглэгчийн профайл</h2>
              </div>
              <div className="card-body">
                {isAuthenticated ? (
                  <div className="row g-3">
                    <div className="col-12">
                      <strong>Нэр:</strong> {user?.name}
                    </div>
                    <div className="col-12">
                      <strong>И-мэйл:</strong> {user?.email}
                    </div>
                    <div className="col-12">
                      <strong>Бүртгэсэн огноо:</strong> {new Date(user?.createdAt).toLocaleString('mn-MN')}
                    </div>
                  </div>
                ) : (
                  <div className="alert alert-warning mb-0">
                    Профайл харахын тулд эхлээд нэвтэрнэ үү.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


