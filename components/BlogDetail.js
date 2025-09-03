'use client'

import { useAuth } from '@/hooks/useAuth'
import { useBlog } from '@/hooks/useBlog'
import { useRouter } from 'next/navigation'

export default function BlogDetail({ post }) {
  const { isAuthenticated } = useAuth()
  const { removePost, isSubmitting } = useBlog()
  const router = useRouter()

  // Огноо форматлах
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('mn-MN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Нийтлэл устгах
  const handleDelete = async () => {
    try {
      const success = await removePost(post.id)
      if (success) {
        router.push('/')
      }
    } catch (error) {
      // Error handling is done in the custom hook
    }
  }

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Нийтлэлийн зураг */}
          <div className="mb-4">
            <img 
              src={post.image} 
              className="img-fluid rounded shadow"
              alt={post.title}
              style={{ width: '100%', height: '400px', objectFit: 'cover' }}
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop'
              }}
            />
          </div>

          {/* Нийтлэлийн мэдээлэл */}
          <article>
            <header className="mb-4">
              <h1 className="display-4 fw-bold mb-3">{post.title}</h1>
              
              <div className="d-flex flex-wrap gap-3 mb-3 text-muted">
                <span>👤 {post.author}</span>
                <span>📅 {formatDate(post.createdAt)}</span>
                {post.updatedAt !== post.createdAt && (
                  <span>🔄 Засварласан: {formatDate(post.updatedAt)}</span>
                )}
              </div>

              {/* Үйлдлүүд */}
              {isAuthenticated && (
                <div className="d-flex gap-2 mb-4">
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => router.push(`/posts/${post.id}/edit`)}
                  >
                    ✏️ Засах
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={handleDelete}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? '⏳ Устгаж байна...' : '🗑️ Устгах'}
                  </button>
                </div>
              )}
            </header>

            {/* Нийтлэлийн агуулга */}
            <div 
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
              style={{
                fontSize: '1.1rem',
                lineHeight: '1.8',
                color: '#333'
              }}
            />
          </article>

          {/* Буцах товч */}
          <div className="mt-5 pt-4 border-top">
            <button
              className="btn btn-secondary"
              onClick={() => router.back()}
            >
              ← Буцах
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
