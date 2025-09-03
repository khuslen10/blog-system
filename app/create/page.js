'use client'

import { useProtectedRoute } from '@/hooks/useAuth'
import Navigation from '@/components/Navigation'
import PostForm from '@/components/PostForm'

export default function CreatePostPage() {
  // Хамгаалалттай хуудас - нэвтэрсэн хэрэглэгчдэд зөвхөн хандах боломжтой
  const isAuthenticated = useProtectedRoute('/login')

  if (!isAuthenticated) {
    return (
      <div>
        <Navigation />
        <div className="container mt-5">
          <div className="alert alert-warning" role="alert">
            <h4 className="alert-heading">Эрх шаардлагатай!</h4>
            <p>Нийтлэл нэмэхийн тулд эхлээд нэвтэрнэ үү.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navigation />
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-header bg-primary text-white">
                <h2 className="card-title mb-0">🆕 Шинэ нийтлэл нэмэх</h2>
              </div>
              <div className="card-body">
                <PostForm mode="create" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
