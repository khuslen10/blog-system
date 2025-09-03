import { useState, useMemo } from 'react'

// Custom hook - Хуудаслал удирдах
export const usePagination = (items = [], itemsPerPage = 6) => {
  const [currentPage, setCurrentPage] = useState(1)

  // Хуудаслал хийсэн өгөгдөл
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return items.slice(startIndex, endIndex)
  }, [items, currentPage, itemsPerPage])

  // Нийт хуудасны тоо
  const totalPages = useMemo(() => {
    return Math.ceil(items.length / itemsPerPage)
  }, [items.length, itemsPerPage])

  // Хуудас солих
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Дараагийн хуудас
  const nextPage = () => {
    goToPage(currentPage + 1)
  }

  // Өмнөх хуудас
  const prevPage = () => {
    goToPage(currentPage - 1)
  }

  // Эхний хуудас
  const firstPage = () => {
    goToPage(1)
  }

  // Сүүлийн хуудас
  const lastPage = () => {
    goToPage(totalPages)
  }

  // Хуудаслалыг дахин эхлүүлэх (жишээ: хайлт хийхэд)
  const resetPagination = () => {
    setCurrentPage(1)
  }

  return {
    currentPage,
    totalPages,
    paginatedData,
    goToPage,
    nextPage,
    prevPage,
    firstPage,
    lastPage,
    resetPagination,
    hasNextPage: currentPage < totalPages,
    hasPrevPage: currentPage > 1
  }
}
