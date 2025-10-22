import { type NextRequest, NextResponse } from "next/server"
import { getBlogPosts, createBlogPost, setBlogPostTags } from "@/lib/mysql/queries"

// 🚀 Cache (5 dakika)
const blogCache = new Map<string, { data: any; timestamp: number }>()
const CACHE_DURATION = 5 * 60 * 1000 // 5 dakika

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const published = searchParams.get("published")
    const includeUnpublished = searchParams.get("includeUnpublished") === "true"
    
    const cacheKey = `blog_${published}_${includeUnpublished}`

    // Cache kontrolü
    const cached = blogCache.get(cacheKey)
    if (cached && (Date.now() - cached.timestamp) < CACHE_DURATION) {
      return NextResponse.json(cached.data)
    }

    const posts = await getBlogPosts(published === "true" && !includeUnpublished)
    
    const responseData = { posts }
    
    // Cache'e kaydet
    blogCache.set(cacheKey, { data: responseData, timestamp: Date.now() })

    return NextResponse.json(responseData)
  } catch (error) {
    console.error("Blog yazıları yükleme hatası:", error)
    return NextResponse.json({ error: "Blog yazıları yüklenemedi" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const tagIds = body.tagIds
    delete body.tagIds // Remove from body as it's not a column in blog_posts
    
    const result:any = await createBlogPost(body)
    
    // Set tags if provided
    if (tagIds && tagIds.length > 0 && result.insertId) {
      await setBlogPostTags(result.insertId, tagIds)
    }
    
    // Cache'i temizle (yeni post eklendi)
    blogCache.clear()
    
    return NextResponse.json({ success: true, result })
  } catch (error) {
    console.error("Blog yazısı oluşturma hatası:", error)
    return NextResponse.json({ error: "Blog yazısı oluşturulamadı" }, { status: 500 })
  }
}
