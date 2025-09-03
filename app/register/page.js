'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Navigation from '@/components/Navigation'
import { toast } from 'react-toastify'

// Validation schema
const schema = yup.object({
  name: yup
    .string()
    .required('Нэр заавал оруулах ёстой')
    .min(2, 'Нэр хамгийн багадаа 2 тэмдэгт байх ёстой')
    .max(50, 'Нэр хамгийн ихдээ 50 тэмдэгт байх ёстой'),
  email: yup
    .string()
    .required('И-мэйл заавал оруулах ёстой')
    .email('И-мэйл хаяг буруу байна'),
  password: yup
    .string()
    .required('Нууц үг заавал оруулах ёстой')
    .min(6, 'Нууц үг хамгийн багадаа 6 тэмдэгт байх ёстой'),
  confirmPassword: yup
    .string()
    .required('Нууц үг баталгаажуулах заавал оруулах ёстой')
    .oneOf([yup.ref('password')], 'Нууц үг таарахгүй байна')
})

export default function RegisterPage() {
  const router = useRouter()
  const { signIn } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    
    try {
      // Mock бүртгэл - бодит системд API дуудалт хийх
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Хэрэглэгчийн мэдээлэл үүсгэх
      const userData = {
        id: Date.now(),
        name: data.name,
        email: data.email,
        createdAt: new Date().toISOString()
      }

      // Автоматаар нэвтрэх
      signIn(userData)
      toast.success('Бүртгэл амжилттай боллоо! Тавтай морилно уу!')
      router.push('/')
    } catch (error) {
      toast.error('Бүртгэл үүсгэхэд алдаа гарлаа')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      <Navigation />
      
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="card shadow">
              <div className="card-header bg-success text-white">
                <h2 className="card-title mb-0 text-center">📝 Бүртгэл үүсгэх</h2>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Нэр */}
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Бүтэн нэр <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      id="name"
                      {...register('name')}
                      placeholder="Таны бүтэн нэр"
                    />
                    {errors.name && (
                      <div className="invalid-feedback">
                        {errors.name.message}
                      </div>
                    )}
                  </div>

                  {/* И-мэйл */}
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      И-мэйл хаяг <span className="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      id="email"
                      {...register('email')}
                      placeholder="example@email.com"
                    />
                    {errors.email && (
                      <div className="invalid-feedback">
                        {errors.email.message}
                      </div>
                    )}
                  </div>

                  {/* Нууц үг */}
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Нууц үг <span className="text-danger">*</span>
                    </label>
                    <input
                      type="password"
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      id="password"
                      {...register('password')}
                      placeholder="Хамгийн багадаа 6 тэмдэгт"
                    />
                    {errors.password && (
                      <div className="invalid-feedback">
                        {errors.password.message}
                      </div>
                    )}
                  </div>

                  {/* Нууц үг баталгаажуулах */}
                  <div className="mb-4">
                    <label htmlFor="confirmPassword" className="form-label">
                      Нууц үг баталгаажуулах <span className="text-danger">*</span>
                    </label>
                    <input
                      type="password"
                      className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                      id="confirmPassword"
                      {...register('confirmPassword')}
                      placeholder="Нууц үгээ дахин оруулна уу"
                    />
                    {errors.confirmPassword && (
                      <div className="invalid-feedback">
                        {errors.confirmPassword.message}
                      </div>
                    )}
                  </div>

                  {/* Товчлуурууд */}
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-success btn-lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Бүртгэж байна...
                        </>
                      ) : (
                        '✅ Бүртгэл үүсгэх'
                      )}
                    </button>
                    
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => router.push('/login')}
                    >
                      Аль хэдийн бүртгэлтэй юу? Нэвтрэх
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
