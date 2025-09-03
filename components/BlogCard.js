'use client'

import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'

export default function BlogCard({ post }) {
  const { isAuthenticated } = useAuth()

  // Огноо форматлах
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('mn-MN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="card blog-card h-100 shadow-sm">
      <img 
        src={post.image} 
        className="card-img-top blog-image" 
        alt={post.title}
        onError={(e) => {
          e.target.src = 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop'
        }}
      />
      
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{post.title}</h5>
        <p className="card-text text-muted flex-grow-1">
          {post.excerpt}
        </p>
        
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <small className="text-muted">
              👤 {post.author}
            </small>
            <small className="text-muted">
              📅 {formatDate(post.createdAt)}
            </small>
          </div>
          
          <div className="d-flex gap-2">
            <Link 
              href={`/posts/${post.id}`}
              className="btn btn-primary btn-sm flex-grow-1"
            >
              Дэлгэрэнгүй
            </Link>
            
            {isAuthenticated && (
              <Link 
                href={`/posts/${post.id}/edit`}
                className="btn btn-outline-secondary btn-sm"
                title="Засах"
              >
                ✏️
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
