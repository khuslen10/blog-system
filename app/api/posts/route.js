import { getAllPosts, createPost } from './data'

// GET - бүх нийтлэлүүд авах
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page')) || 1
    const limit = parseInt(searchParams.get('limit')) || 6
    const search = searchParams.get('search') || ''
    
    const allPosts = getAllPosts()
    let filteredPosts = allPosts
    
    // Хайлт хийх
    if (search) {
      filteredPosts = allPosts.filter(post => 
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        post.content.toLowerCase().includes(search.toLowerCase())
      )
    }
    
    // Хуудаслал
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex)
    
    return Response.json({
      posts: paginatedPosts,
      total: filteredPosts.length,
      page,
      totalPages: Math.ceil(filteredPosts.length / limit)
    })
  } catch (error) {
    return Response.json(
      { error: 'Нийтлэлүүд авахад алдаа гарлаа' },
      { status: 500 }
    )
  }
}

// POST - шинэ нийтлэл нэмэх
export async function POST(request) {
  try {
    const body = await request.json()
    
    const newPost = createPost(body)
    return Response.json(newPost, { status: 201 })
  } catch (error) {
    return Response.json(
      { error: 'Нийтлэл нэмэхэд алдаа гарлаа' },
      { status: 500 }
    )
  }
}
