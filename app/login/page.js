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
  email: yup
    .string()
    .required('И-мэйл заавал оруулах ёстой')
    .email('И-мэйл хаяг буруу байна'),
  password: yup
    .string()
    .required('Нууц үг заавал оруулах ёстой')
    .min(6, 'Нууц үг хамгийн багадаа 6 тэмдэгт байх ёстой')
})

export default function LoginPage() {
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
      // Mock нэвтрэх - бодит системд API дуудалт хийх
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Хэрэглэгчийн мэдээлэл үүсгэх
      const userData = {
        id: Date.now(),
        name: 'Батбаяр',
        email: data.email,
        createdAt: new Date().toISOString()
      }

      // Нэвтрэх
      signIn(userData)
      toast.success('Амжилттай нэвтэрлээ! Тавтай морилно уу!')
      router.push('/')
    } catch (error) {
      toast.error('Нэвтрэхэд алдаа гарлаа. И-мэйл эсвэл нууц үг буруу байна.')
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
              <div className="card-header bg-primary text-white">
                <h2 className="card-title mb-0 text-center">🔐 Нэвтрэх</h2>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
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
                  <div className="mb-4">
                    <label htmlFor="password" className="form-label">
                      Нууц үг <span className="text-danger">*</span>
                    </label>
                    <input
                      type="password"
                      className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                      id="password"
                      {...register('password')}
                      placeholder="Нууц үгээ оруулна уу"
                    />
                    {errors.password && (
                      <div className="invalid-feedback">
                        {errors.password.message}
                      </div>
                    )}
                  </div>

                  {/* Товчлуурууд */}
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Нэвтэрч байна...
                        </>
                      ) : (
                        '🚀 Нэвтрэх'
                      )}
                    </button>
                    
                    <button
                      type="button"
                      className="btn btn-outline-success"
                      onClick={() => router.push('/register')}
                    >
                      Шинэ хэрэглэгч үү? Бүртгэл үүсгэх
                    </button>
                  </div>
                </form>

                {/* Demo хэрэглэгч */}
                <div className="mt-4 p-3 bg-light rounded">
                  <h6 className="text-muted mb-2">Demo хэрэглэгч:</h6>
                  <small className="text-muted">
                    И-мэйл: demo@example.com<br />
                    Нууц үг: 123456
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
