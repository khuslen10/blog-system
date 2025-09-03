import { getPostById, updatePost, deletePost } from '../data'

// GET - нэг нийтлэл авах
export async function GET(request, { params }) {
  try {
    const id = parseInt(params.id)
    const post = getPostById(id)
    
    if (!post) {
      return Response.json(
        { error: 'Нийтлэл олдсонгүй' },
        { status: 404 }
      )
    }
    
    return Response.json(post)
  } catch (error) {
    return Response.json(
      { error: 'Нийтлэл авахад алдаа гарлаа' },
      { status: 500 }
    )
  }
}

// PUT - нийтлэл засах
export async function PUT(request, { params }) {
  try {
    const id = parseInt(params.id)
    const body = await request.json()
    const updated = updatePost(id, body)
    if (!updated) {
      return Response.json(
        { error: 'Нийтлэл олдсонгүй' },
        { status: 404 }
      )
    }
    return Response.json(updated)
  } catch (error) {
    return Response.json(
      { error: 'Нийтлэл засварлахад алдаа гарлаа' },
      { status: 500 }
    )
  }
}

// DELETE - нийтлэл устгах
export async function DELETE(request, { params }) {
  try {
    const id = parseInt(params.id)
    const ok = deletePost(id)
    if (!ok) {
      return Response.json(
        { error: 'Нийтлэл олдсонгүй' },
        { status: 404 }
      )
    }
    return Response.json({ message: 'Нийтлэл амжилттай устгагдлаа' })
  } catch (error) {
    return Response.json(
      { error: 'Нийтлэл устгахад алдаа гарлаа' },
      { status: 500 }
    )
  }
}
