'use client'

import { useEffect, useState, useMemo } from 'react'
import { useBlog } from '@/hooks/useBlog'
import { usePagination } from '@/hooks/usePagination'
import Navigation from '@/components/Navigation'
import BlogCard from '@/components/BlogCard'
import SearchSection from '@/components/SearchSection'
import Pagination from '@/components/Pagination'
import LoadingSpinner from '@/components/LoadingSpinner'

export default function HomePage() {
  const { posts, loading, error, loadPosts } = useBlog()
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  // Хайлт хийсэн нийтлэлүүд
  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts || []
    
    return (posts || []).filter(post => 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [posts, searchQuery])

  // Хуудаслал
  const {
    currentPage,
    totalPages,
    paginatedData: currentPosts,
    goToPage,
    resetPagination
  } = usePagination(filteredPosts, 6)

  // Хайлт хийх
  const handleSearch = (query) => {
    setSearchQuery(query)
    resetPagination() // Хайлт хийхэд эхний хуудас руу буцах
  }

  if (loading) {
    return (
      <div>
        <Navigation />
        <LoadingSpinner />
      </div>
    )
  }

  if (error) {
    return (
      <div>
        <Navigation />
        <div className="container mt-5">
          <div className="alert alert-danger" role="alert">
            <h4 className="alert-heading">Алдаа!</h4>
            <p>{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navigation />
      
      {/* Хайлтын хэсэг */}
      <SearchSection onSearch={handleSearch} />
      
      {/* Нийтлэлүүд */}
      <div className="container my-5">
        <div className="row">
          <div className="col-12">
            <h2 className="mb-4">
              {searchQuery ? `"${searchQuery}" хайлтын үр дүн (${filteredPosts.length})` : 'Сүүлийн нийтлэлүүд'}
            </h2>
          </div>
        </div>
        
        {currentPosts.length === 0 ? (
          <div className="row">
            <div className="col-12">
              <div className="alert alert-info text-center" role="alert">
                <h4>Нийтлэл олдсонгүй</h4>
                <p>Хайлтын үгээ өөрчилж үзээрэй эсвэл шинэ нийтлэл нэмээрэй.</p>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="row">
              {currentPosts.map(post => (
                <div key={post.id} className="col-lg-4 col-md-6 mb-4">
                  <BlogCard post={post} />
                </div>
              ))}
            </div>
            
            {/* Хуудаслал */}
            {totalPages > 1 && (
              <div className="row">
                <div className="col-12">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={goToPage}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>
      
      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5>Блог Систем</h5>
              <p>Next.js ашиглан бүтээсэн блог систем.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
