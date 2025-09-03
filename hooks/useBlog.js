import { useBlogStore } from '@/lib/store'
import { useState, useCallback } from 'react'
import { toast } from 'react-toastify'

// Custom hook - Blog удирдах
export const useBlog = () => {
  const { 
    posts, 
    loading, 
    error, 
    fetchPosts, 
    fetchPost: storeFetchPost,
    createPost, 
    updatePost, 
    deletePost 
  } = useBlogStore()
  
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Нийтлэлүүд авах
  const loadPosts = useCallback(async () => {
    try {
      await fetchPosts()
    } catch (error) {
      toast.error('Нийтлэлүүд авахад алдаа гарлаа')
    }
  }, [fetchPosts])

  // Нэг нийтлэл авах
  const fetchPost = useCallback(async (id) => {
    try {
      const post = await storeFetchPost(id)
      return post
    } catch (error) {
      toast.error('Нийтлэл олдсонгүй')
      throw error
    }
  }, [storeFetchPost])

  // Шинэ нийтлэл нэмэх
  const addPost = useCallback(async (postData) => {
    setIsSubmitting(true)
    try {
      const newPost = await createPost(postData)
      toast.success('Нийтлэл амжилттай нэмэгдлээ!')
      return newPost
    } catch (error) {
      toast.error(error.message || 'Нийтлэл нэмэхэд алдаа гарлаа')
      throw error
    } finally {
      setIsSubmitting(false)
    }
  }, [createPost])

  // Нийтлэл засах
  const editPost = useCallback(async (id, postData) => {
    setIsSubmitting(true)
    try {
      const updatedPost = await updatePost(id, postData)
      // Ensure home list reflects latest data
      await fetchPosts()
      toast.success('Нийтлэл амжилттай шинэчлэгдлээ!')
      return updatedPost
    } catch (error) {
      toast.error(error.message || 'Нийтлэл засах үед алдаа гарлаа')
      throw error
    } finally {
      setIsSubmitting(false)
    }
  }, [updatePost, fetchPosts])

  // Нийтлэл устгах
  const removePost = useCallback(async (id) => {
    if (!window.confirm('Та энэ нийтлэлийг устгахдаа итгэлтэй байна уу?')) {
      return false
    }
    
    setIsSubmitting(true)
    try {
      await deletePost(id)
      toast.success('Нийтлэл амжилттай устгагдлаа!')
      return true
    } catch (error) {
      toast.error(error.message || 'Нийтлэл устгахад алдаа гарлаа')
      return false
    } finally {
      setIsSubmitting(false)
    }
  }, [deletePost])

  return {
    posts,
    loading,
    error,
    isSubmitting,
    loadPosts,
    fetchPost,
    addPost,
    editPost,
    removePost
  }
}
