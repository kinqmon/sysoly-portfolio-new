"use client"

import { useEffect, useState } from "react"
import { notFound, useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, Clock, Eye, User, Tag, FolderOpen, ThumbsUp, Heart, Share2, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/hooks/use-toast"

interface BlogPost {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  cover_image: string | null
  author: string
  published_at: string
  reading_time: number
  view_count: number
  focus_keyword: string | null
  category_name?: string
  category_slug?: string
  category_id?: string
  tags?: Array<{ id: string; name: string; slug: string }>
  relatedPosts?: Array<{
    id: string
    title: string
    slug: string
    excerpt: string
    cover_image: string | null
    published_at: string
    reading_time: number
  }>
}

export default function BlogPostPage() {
  const params = useParams()
  const slug = params?.slug as string
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null)
  const [reactionLoading, setReactionLoading] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`/api/blog/${slug}`)
        const data = await response.json()
        if (data.post) {
          setPost(data.post)
        } else {
          setPost(null)
        }
      } catch (error) {
        console.error("Blog yazısı yükleme hatası:", error)
        setPost(null)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchPost()
    }
    
    // Check if user already reacted
    const storedReaction = localStorage.getItem(`blog-reaction-${slug}`)
    if (storedReaction) {
      setSelectedReaction(storedReaction)
    }
  }, [slug])

  const handleReaction = async (reactionType: string) => {
    if (!post || reactionLoading) return
    
    setReactionLoading(true)
    
    try {
      const response = await fetch(`/api/blog/${slug}/reaction`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reaction: reactionType })
      })

      const data = await response.json()

      if (response.ok) {
        setSelectedReaction(reactionType)
        localStorage.setItem(`blog-reaction-${slug}`, reactionType)
        
        const messages = {
          like: "Beğendiğiniz için teşekkürler! 👍",
          love: "Harika! Mutlu olduk! ❤️",
          share: "Paylaşım linki panoya kopyalandı! 📤"
        }
        
        if (reactionType === 'share') {
          try {
            await navigator.clipboard.writeText(window.location.href)
          } catch (clipboardError) {
            console.error('Clipboard error:', clipboardError)
          }
        }
        
        toast({
          title: "Geri bildiriminiz alındı",
          description: messages[reactionType as keyof typeof messages],
        })
      } else {
        throw new Error(data.error || 'Reaction failed')
      }
    } catch (error) {
      console.error("Reaction error:", error)
      toast({
        title: "Hata",
        description: "Bir hata oluştu. Lütfen tekrar deneyin.",
        variant: "destructive"
      })
    } finally {
      setReactionLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-32 mb-8" />
          <Skeleton className="h-96 w-full mb-8" />
          <Skeleton className="h-16 w-3/4 mb-4" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    )
  }

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Blog'a Dön
            </Link>
          </Button>
        </div>
      </div>

      {/* Cover Image */}
      {post.cover_image && (
        <div className="relative h-[250px] md:h-[350px] lg:h-[450px] overflow-hidden mb-8">
          <Image
            src={post.cover_image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
        </div>
      )}

      {/* Content */}
      <article className="container mx-auto px-4 py-8 lg:py-12">
        <div className="max-w-6xl mx-auto">
          {/* Category & Tags */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {post.category_name && (
              <Badge className="bg-primary text-primary-foreground">
                <FolderOpen className="mr-1 h-3 w-3" />
                {post.category_name}
              </Badge>
            )}
            {post.tags && post.tags.length > 0 && (
              <>
                {post.tags.map((tag) => (
                  <Badge key={tag.id} variant="secondary" className="text-xs">
                    <Tag className="mr-1 h-3 w-3" />
                    {tag.name}
                  </Badge>
                ))}
              </>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 text-balance leading-tight">
            {post.title}
          </h1>

          {/* Author Info & Meta */}
          <div className="flex flex-wrap items-center gap-6 mb-12 pb-8 border-b text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-md">
                <User className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <div className="font-semibold text-foreground text-base">{post.author}</div>
                <div className="text-xs">Yazar</div>
              </div>
            </div>

            <Separator orientation="vertical" className="h-10 hidden md:block" />

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>
                {new Date(post.published_at).toLocaleDateString("tr-TR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>

            <Separator orientation="vertical" className="h-10 hidden md:block" />

            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{post.reading_time} dk okuma</span>
            </div>

            <Separator orientation="vertical" className="h-10 hidden md:block" />

            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              <span>{post.view_count || 0} görüntülenme</span>
            </div>
          </div>

          {/* Excerpt */}
          {post.excerpt && (
            <div className="bg-gradient-to-r from-muted/30 to-muted/10 rounded-xl p-8 mb-12 border-l-4 border-primary shadow-sm">
              <p className="text-xl leading-relaxed text-foreground/80 italic font-light">{post.excerpt}</p>
            </div>
          )}

          {/* Main Content */}
          <Card className="mb-12 shadow-lg">
            <CardContent className="p-8 md:p-12 lg:p-16">
              <div
                className="blog-content prose prose-lg prose-slate max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </CardContent>
          </Card>
          
          <style jsx global>{`
            .blog-content {
              line-height: 1.8;
              color: hsl(var(--foreground));
            }
            
            .blog-content h2 {
              font-size: 2rem;
              font-weight: 700;
              margin-top: 3rem;
              margin-bottom: 1.5rem;
              padding-bottom: 1rem;
              border-bottom: 2px solid hsl(var(--primary) / 0.2);
              line-height: 1.3;
              color: hsl(var(--foreground));
            }
            
            .blog-content h2:first-child {
              margin-top: 0;
            }
            
            .blog-content h3 {
              font-size: 1.5rem;
              font-weight: 600;
              margin-top: 2.5rem;
              margin-bottom: 1rem;
              color: hsl(var(--primary));
              line-height: 1.4;
            }
            
            .blog-content p {
              font-size: 18px;
              line-height: 1.9;
              margin-bottom: 1.75rem;
              color: hsl(var(--foreground) / 0.9);
              font-weight: 400;
            }
            
            .blog-content p + p {
              margin-top: 1.5rem;
            }
            
            .blog-content ul,
            .blog-content ol {
              margin-top: 1.5rem;
              margin-bottom: 1.5rem;
              padding-left: 1.5rem;
              color: hsl(var(--foreground) / 0.9);
            }
            
            .blog-content li {
              font-size: 18px;
              line-height: 1.8;
              margin-top: 0.75rem;
              margin-bottom: 0.75rem;
              color: hsl(var(--foreground) / 0.9);
            }
            
            .blog-content strong {
              font-weight: 600;
              color: hsl(var(--foreground));
            }
            
            .blog-content a {
              color: hsl(var(--primary));
              text-decoration: none;
              font-weight: 500;
            }
            
            .blog-content a:hover {
              text-decoration: underline;
            }
            
            .blog-content blockquote {
              border-left: 4px solid hsl(var(--primary));
              background: hsl(var(--muted) / 0.5);
              padding: 1rem 1.5rem;
              margin: 2rem 0;
              font-style: normal;
              color: hsl(var(--foreground) / 0.9);
            }
            
            .blog-content img {
              border-radius: 0.5rem;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
              margin: 2rem 0;
              width: 100%;
              height: auto;
            }
            
            .blog-content code {
              background: hsl(var(--muted));
              color: hsl(var(--foreground));
              padding: 0.125rem 0.375rem;
              border-radius: 0.25rem;
              font-size: 0.875rem;
              font-family: monospace;
            }
            
            .blog-content pre {
              background: hsl(var(--muted));
              color: hsl(var(--foreground));
              border-radius: 0.5rem;
              padding: 1.5rem;
              margin: 2rem 0;
              overflow-x: auto;
            }
            
            .blog-content pre code {
              background: transparent;
              padding: 0;
              color: inherit;
            }
            
            @media (min-width: 768px) {
              .blog-content h2 {
                font-size: 2.5rem;
              }
              
              .blog-content h3 {
                font-size: 1.875rem;
              }
            }
          `}</style>

          {/* Share & Feedback */}
          <Card className="mb-12 border-2 border-primary/10 bg-gradient-to-br from-background to-muted/20">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Bu yazı faydalı oldu mu?</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Görüşlerinizi bizimle paylaşın!
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                  <Button 
                    variant={selectedReaction === 'like' ? 'default' : 'outline'} 
                    size="lg"
                    onClick={() => handleReaction('like')}
                    className="min-w-[140px] transition-all hover:scale-105"
                    disabled={reactionLoading || (selectedReaction !== null && selectedReaction !== 'like')}
                  >
                    {reactionLoading ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                      <ThumbsUp className="mr-2 h-5 w-5" />
                    )}
                    Beğendim
                  </Button>
                  <Button 
                    variant={selectedReaction === 'love' ? 'default' : 'outline'} 
                    size="lg"
                    onClick={() => handleReaction('love')}
                    className="min-w-[140px] transition-all hover:scale-105"
                    disabled={reactionLoading || (selectedReaction !== null && selectedReaction !== 'love')}
                  >
                    {reactionLoading ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                      <Heart className="mr-2 h-5 w-5" />
                    )}
                    Harika
                  </Button>
                  <Button 
                    variant={selectedReaction === 'share' ? 'default' : 'outline'} 
                    size="lg"
                    onClick={() => handleReaction('share')}
                    className="min-w-[140px] transition-all hover:scale-105"
                    disabled={reactionLoading}
                  >
                    {reactionLoading ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                      <Share2 className="mr-2 h-5 w-5" />
                    )}
                    Paylaş
                  </Button>
                </div>
                {selectedReaction && selectedReaction !== 'share' && (
                  <p className="text-sm text-primary mt-4 font-medium animate-in fade-in slide-in-from-bottom-2">
                    ✓ Geri bildiriminiz kaydedildi
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Related Posts */}
          {post.relatedPosts && post.relatedPosts.length > 0 && (
            <div className="mb-12">
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-bold">İlgili Yazılar</h2>
                  <p className="text-sm text-muted-foreground">
                    Bu konuyla ilgili diğer yazılarımız
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-3">
                    {post.relatedPosts.map((relatedPost) => (
                      <Link
                        key={relatedPost.id}
                        href={`/blog/${relatedPost.slug}`}
                        className="group"
                      >
                        <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1">
                          {relatedPost.cover_image && (
                            <div className="relative aspect-video overflow-hidden rounded-t-lg">
                              <Image
                                src={relatedPost.cover_image}
                                alt={relatedPost.title}
                                fill
                                className="object-cover transition-transform group-hover:scale-105"
                              />
                            </div>
                          )}
                          <CardContent className="p-4">
                            <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                              {relatedPost.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                              {relatedPost.excerpt}
                            </p>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(relatedPost.published_at).toLocaleDateString(
                                  "tr-TR"
                                )}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {relatedPost.reading_time} dk
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </article>
    </div>
  )
}
