'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useRouter } from 'next/navigation'
import { useBlog } from '@/hooks/useBlog'
import dynamic from 'next/dynamic'

// React-Quill-г динамик ачаалах (SSR асуудлыг шийдэх)
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })
import 'react-quill/dist/quill.snow.css'

// Validation schema
const schema = yup.object({
  title: yup
    .string()
    .required('Гарчиг заавал оруулах ёстой')
    .min(5, 'Гарчиг хамгийн багадаа 5 тэмдэгт байх ёстой')
    .max(200, 'Гарчиг хамгийн ихдээ 200 тэмдэгт байх ёстой'),
  excerpt: yup
    .string()
    .required('Товч тайлбар заавал оруулах ёстой')
    .min(20, 'Товч тайлбар хамгийн багадаа 20 тэмдэгт байх ёстой')
    .max(500, 'Товч тайлбар хамгийн ихдээ 500 тэмдэгт байх ёстой'),
  content: yup
    .string()
    .required('Агуулга заавал оруулах ёстой')
    .min(50, 'Агуулга хамгийн багадаа 50 тэмдэгт байх ёстой'),
  image: yup
    .string()
    .url('Зурагны URL буруу байна')
    .optional(),
  author: yup
    .string()
    .required('Зохиогчийн нэр заавал оруулах ёстой')
    .min(2, 'Зохиогчийн нэр хамгийн багадаа 2 тэмдэгт байх ёстой')
})

export default function PostForm({ mode = 'create', initialData = null }) {
  const router = useRouter()
  const { addPost, editPost, isSubmitting } = useBlog()
  const [content, setContent] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: initialData?.title || '',
      excerpt: initialData?.excerpt || '',
      content: initialData?.content || '',
      image: initialData?.image || '',
      author: initialData?.author || ''
    }
  })

  // React-Quill-ийн тохиргоо
  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['blockquote', 'code-block'],
      ['link', 'image'],
      ['clean']
    ],
  }

  const quillFormats = [
    'header', 'bold', 'italic', 'underline', 'strike',
    'list', 'bullet', 'blockquote', 'code-block',
    'link', 'image'
  ]

  useEffect(() => {
    if (initialData) {
      setContent(initialData.content)
    }
  }, [initialData])

  // Form submit
  const onSubmit = async (data) => {
    try {
      // Check if content is empty
      if (!content || content.trim() === '<p><br></p>' || content.trim() === '') {
        setValue('content', '', { shouldValidate: true });
        return;
      }
      
      const postData = {
        ...data,
        content: content
      }

      if (mode === 'create') {
        await addPost(postData)
        router.push('/')
      } else {
        await editPost(initialData.id, postData)
        // Navigate to detail then softly refresh routing cache
        await router.replace(`/posts/${initialData.id}`)
        router.refresh()
      }
    } catch (error) {
      // Error handling is done in the custom hook
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="row">
        {/* Гарчиг */}
        <div className="col-12 mb-3">
          <label htmlFor="title" className="form-label">
            Гарчиг <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className={`form-control ${errors.title ? 'is-invalid' : ''}`}
            id="title"
            {...register('title')}
            placeholder="Нийтлэлийн гарчиг оруулна уу"
          />
          {errors.title && (
            <div className="invalid-feedback">
              {errors.title.message}
            </div>
          )}
        </div>

        {/* Товч тайлбар */}
        <div className="col-12 mb-3">
          <label htmlFor="excerpt" className="form-label">
            Товч тайлбар <span className="text-danger">*</span>
          </label>
          <textarea
            className={`form-control ${errors.excerpt ? 'is-invalid' : ''}`}
            id="excerpt"
            rows="3"
            {...register('excerpt')}
            placeholder="Нийтлэлийн товч тайлбар оруулна уу"
          />
          {errors.excerpt && (
            <div className="invalid-feedback">
              {errors.excerpt.message}
            </div>
          )}
        </div>

        {/* Зохиогч */}
        <div className="col-md-6 mb-3">
          <label htmlFor="author" className="form-label">
            Зохиогч <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className={`form-control ${errors.author ? 'is-invalid' : ''}`}
            id="author"
            {...register('author')}
            placeholder="Зохиогчийн нэр оруулна уу"
          />
          {errors.author && (
            <div className="invalid-feedback">
              {errors.author.message}
            </div>
          )}
        </div>

        {/* Зурагны URL */}
        <div className="col-md-6 mb-3">
          <label htmlFor="image" className="form-label">
            Зурагны URL
          </label>
          <input
            type="url"
            className={`form-control ${errors.image ? 'is-invalid' : ''}`}
            id="image"
            {...register('image')}
            placeholder="https://example.com/image.jpg"
          />
          {errors.image && (
            <div className="invalid-feedback">
              {errors.image.message}
            </div>
          )}
        </div>

        {/* Агуулга */}
        <div className="col-12 mb-4">
          <label className="form-label">
            Агуулга <span className="text-danger">*</span>
          </label>
          <div className={`${errors.content ? 'border border-danger rounded' : ''}`}>
            <input type="hidden" {...register('content')} />
            <ReactQuill
              theme="snow"
              value={content}
              onChange={(value) => {
                setContent(value);
                setValue('content', value, { shouldValidate: true });
              }}
              modules={quillModules}
              formats={quillFormats}
              placeholder="Нийтлэлийн агуулга оруулна уу..."
              style={{ minHeight: '300px' }}
            />
          </div>
          {errors.content && (
            <div className="text-danger small mt-1">
              {errors.content.message}
            </div>
          )}
        </div>

        {/* Товчлуурууд */}
        <div className="col-12">
          <div className="d-flex gap-2 justify-content-end">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => router.back()}
            >
              Цуцлах
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  {mode === 'create' ? 'Нэмж байна...' : 'Засаж байна...'}
                </>
              ) : (
                mode === 'create' ? '✅ Нийтлэл нэмэх' : '💾 Хадгалах'
              )}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
