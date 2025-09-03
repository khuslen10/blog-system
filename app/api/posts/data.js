// API маршрутуудад ашиглагдах санах ойн мэдээллийн модуль
// Анхаар: Энэ нь сервер дахин эхлэх үед дахин тохируулагдана бөгөөд байнгын хадгалалтгүй.

let posts = [
  {
    id: 1,
    title: 'Next.js-ийн тухай',
    excerpt:
      'Next.js бол React-ийн хүчирхэг framework юм. Энэ нь server-side rendering, static site generation болон бусад олон онцлогийг агуулдаг.',
    content:
      '<h2>Next.js гэж юу вэ?</h2><p>Next.js бол React-ийн хүчирхэг framework юм. Энэ нь server-side rendering, static site generation болон бусад олон онцлогийг агуулдаг.</p><p>Next.js-ийн гол давуу талууд:</p><ul><li>Server-side rendering</li><li>Static site generation</li><li>API routes</li><li>Automatic code splitting</li></ul>',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
    author: 'Батбаяр',
    createdAt: new Date('2025-09-03').toISOString(),
    updatedAt: new Date('2025-09-03').toISOString(),
  },
  {
    id: 2,
    title: 'React Hooks-ийн ашиглалт',
    excerpt:
      'React Hooks нь функц компонентуудад state болон lifecycle methods ашиглах боломжийг олгодог. Энэ нь React-ийн хамгийн чухал онцлогуудын нэг юм.',
    content:
      '<h2>React Hooks гэж юу вэ?</h2><p>React Hooks нь функц компонентуудад state болон lifecycle methods ашиглах боломжийг олгодог.</p><h3>Түгээмэл ашиглагддаг Hooks:</h3><ul><li>useState - state удирдах</li><li>useEffect - side effects гүйцэтгэх</li><li>useContext - context ашиглах</li><li>useReducer - төвөгтэй state удирдах</li></ul>',
    image:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
    author: 'Сара',
    createdAt: new Date('2025-09-03').toISOString(),
    updatedAt: new Date('2025-09-03').toISOString(),
  },
  {
    id: 3,
    title: 'JavaScript ES6+ онцлогууд',
    excerpt:
      'ES6+ нь JavaScript хэлэнд олон шинэ онцлогууд нэмсэн. Arrow functions, destructuring, template literals зэрэг нь код бичихэд илүү хялбар болгосон.',
    content:
      '<h2>ES6+ онцлогууд</h2><p>ES6+ нь JavaScript хэлэнд олон шинэ онцлогууд нэмсэн.</p><h3>Гол онцлогууд:</h3><ul><li>Arrow Functions</li><li>Destructuring</li><li>Template Literals</li><li>Classes</li><li>Modules</li><li>Promises</li></ul>',
    image:
      'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&h=400&fit=crop',
    author: 'Очирбат',
    createdAt: new Date('2025-09-03').toISOString(),
    updatedAt: new Date('2025-09-03').toISOString(),
  },
]

// Бүх нийтлэлийг авах функц
export const getAllPosts = () => posts

// ID-ээр нийтлэл авах функц
export const getPostById = (id) => posts.find((p) => p.id === id)

// Шинэ нийтлэл үүсгэх функц
export const createPost = (data) => {
  const nextId = posts.length > 0 ? Math.max(...posts.map((p) => p.id)) + 1 : 1
  const now = new Date().toISOString()
  const newPost = {
    id: nextId,
    title: data.title,
    excerpt: data.excerpt,
    content: data.content,
    image:
      data.image ||
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop',
    author: data.author || 'Зохиогч',
    createdAt: now,
    updatedAt: now,
  }
  posts = [newPost, ...posts]
  return newPost
}

// Нийтлэл шинэчлэх функц
export const updatePost = (id, data) => {
  const index = posts.findIndex((p) => p.id === id)
  if (index === -1) return null
  const updated = {
    ...posts[index],
    title: data.title,
    excerpt: data.excerpt,
    content: data.content,
    image: data.image || posts[index].image,
    author: data.author || posts[index].author,
    updatedAt: new Date().toISOString(),
  }
  posts[index] = updated
  return updated
}

// Нийтлэл устгах функц
export const deletePost = (id) => {
  const index = posts.findIndex((p) => p.id === id)
  if (index === -1) return false
  posts.splice(index, 1)
  return true
}
