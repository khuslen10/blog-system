'use client'

import { useState } from 'react'

export default function SearchSection({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    // Хэрэглэгч бичихэд шууд хайлт хийх
    onSearch(value)
  }

  return (
    <section className="search-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <h1 className="display-4 mb-4">Блог нийтлэлүүд</h1>
            <p className="lead mb-4">
              Сонирхолтой нийтлэлүүдийг олж, шинэ мэдлэг олж авна уу
            </p>
            
            <form onSubmit={handleSubmit} className="d-flex gap-2">
              <div className="flex-grow-1">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Нийтлэл хайх..."
                  value={searchQuery}
                  onChange={handleInputChange}
                />
              </div>
              <button 
                type="submit" 
                className="btn btn-light btn-lg px-4"
              >
                🔍 Хайх
              </button>
            </form>
            
            {searchQuery && (
              <div className="mt-3">
                <small className="text-light">
                  "{searchQuery}" гэсэн үгээр хайж байна
                </small>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
