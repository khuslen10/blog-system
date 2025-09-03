import { notFound } from 'next/navigation'
import Navigation from '@/components/Navigation'
import BlogDetail from '@/components/BlogDetail'

// Засварлалтыг шууд тусгахын тулд энэ хуудсыг динамикаар ачаална
// Бүх засварыг шууд тусгахын тулд динамик агуулгыг идэвхжүүлнэ
export const dynamic = 'force-dynamic'
export const revalidate = 0
export const fetchCache = 'force-no-store'

export default async function BlogPostPage({ params }) {
  // Сервер компонент нь өгөгдөл татахад ашиглагдана
  let post
  
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/posts/${params.id}`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      notFound()
    }
    
    post = await response.json()
  } catch (error) {
    notFound()
  }

  return (
    <div>
      <Navigation />
      <BlogDetail post={post} />
    </div>
  )
}

// Статик хуудас үүсгэх - засварлалтын явцад хуучирсан өгөгдөл гарахаас сэргийлнэ

// SEO мета өгөгдөл үүсгэх
export async function generateMetadata({ params }) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/posts/${params.id}`, { cache: 'no-store' })
    
    if (!response.ok) {
      return {
        title: 'Нийтлэл олдсонгүй',
        description: 'Хүссэн нийтлэл олдсонгүй байна.'
      }
    }
    
    const post = await response.json()
    
    return {
      title: post.title,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        images: [post.image],
        type: 'article',
        publishedTime: post.createdAt,
        modifiedTime: post.updatedAt,
        authors: [post.author],
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.excerpt,
        images: [post.image],
      }
    }
  } catch (error) {
    return {
      title: 'Алдаа',
      description: 'Нийтлэл авахад алдаа гарлаа.'
    }
  }
}
