'use client'

import { useProtectedRoute } from '@/hooks/useAuth'
import { useBlog } from '@/hooks/useBlog'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'
import PostForm from '@/components/PostForm'
import LoadingSpinner from '@/components/LoadingSpinner'

export default function EditPostPage({ params }) {
  // Хамгаалалттай хуудас - нэвтэрсэн хэрэглэгчдэд зөвхөн хандах боломжтой
  const isAuthenticated = useProtectedRoute('/login')
  const { fetchPost } = useBlog()
  const router = useRouter()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isAuthenticated) return

    // Нийтлэл авах
    const loadPost = async () => {
      try {
        const postData = await fetchPost(params.id)
        setPost(postData)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [isAuthenticated, fetchPost, params.id])

  if (!isAuthenticated) {
    return (
      <div>
        <Navigation />
        <div className="container mt-5">
          <div className="alert alert-warning" role="alert">
            <h4 className="alert-heading">Эрх шаардлагатай!</h4>
            <p>Нийтлэл засварлахын тулд эхлээд нэвтэрнэ үү.</p>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div>
        <Navigation />
        <div className="container mt-5">
          <LoadingSpinner />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div>
        <Navigation />
        <div className="container mt-5">
          <div className="alert alert-danger" role="alert">
            <h4 className="alert-heading">Алдаа гарлаа!</h4>
            <p>{error}</p>
            <button 
              className="btn btn-secondary" 
              onClick={() => router.back()}
            >
              Буцах
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div>
        <Navigation />
        <div className="container mt-5">
          <div className="alert alert-warning" role="alert">
            Нийтлэл олдсонгүй.
          </div>
          <button 
            className="btn btn-secondary" 
            onClick={() => router.back()}
          >
            Буцах
          </button>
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
            <h1 className="mb-4">Нийтлэл засах</h1>
            <PostForm 
              mode="edit"
              initialData={post} 
              onSuccess={() => router.push(`/posts/${post.id}`)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
