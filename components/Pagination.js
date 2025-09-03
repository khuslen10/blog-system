'use client'

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  // Хуудасны дугаарууд үүсгэх
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5
    
    if (totalPages <= maxVisiblePages) {
      // Бүх хуудас харуулах
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      // Одоогийн хуудасны эргэн тойронд хуудаснууд харуулах
      let startPage = Math.max(1, currentPage - 2)
      let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)
      
      // Хэрэв төгсгөлд хүрсэн бол эхлэлийг тохируулах
      if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1)
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }
    }
    
    return pages
  }

  const pageNumbers = getPageNumbers()

  return (
    <nav aria-label="Хуудаслал">
      <ul className="pagination justify-content-center">
        {/* Өмнөх хуудас */}
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Өмнөх хуудас"
          >
            « Өмнөх
          </button>
        </li>

        {/* Эхний хуудас (хэрэв харагдахгүй бол) */}
        {pageNumbers[0] > 1 && (
          <>
            <li className="page-item">
              <button
                className="page-link"
                onClick={() => onPageChange(1)}
              >
                1
              </button>
            </li>
            {pageNumbers[0] > 2 && (
              <li className="page-item disabled">
                <span className="page-link">...</span>
              </li>
            )}
          </>
        )}

        {/* Хуудасны дугаарууд */}
        {pageNumbers.map(pageNumber => (
          <li 
            key={pageNumber}
            className={`page-item ${currentPage === pageNumber ? 'active' : ''}`}
          >
            <button
              className="page-link"
              onClick={() => onPageChange(pageNumber)}
            >
              {pageNumber}
            </button>
          </li>
        ))}

        {/* Сүүлийн хуудас (хэрэв харагдахгүй бол) */}
        {pageNumbers[pageNumbers.length - 1] < totalPages && (
          <>
            {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
              <li className="page-item disabled">
                <span className="page-link">...</span>
              </li>
            )}
            <li className="page-item">
              <button
                className="page-link"
                onClick={() => onPageChange(totalPages)}
              >
                {totalPages}
              </button>
            </li>
          </>
        )}

        {/* Дараагийн хуудас */}
        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Дараагийн хуудас"
          >
            Дараагийн »
          </button>
        </li>
      </ul>
    </nav>
  )
}
