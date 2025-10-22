"use client"

import { useEffect, useState, use } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { CommentSection } from "@/components/comment-section"
import { ArrowLeft, ExternalLink, Check, Loader2, MessageCircle } from "lucide-react"
import type { Demo } from "@/lib/demo-context"

export default function DemoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [demo, setDemo] = useState<Demo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let isMounted = true
    let retryCount = 0
    const maxRetries = 2

    const fetchDemo = async () => {
      try {
        setError(false)
        
        // Simple fetch - API already has caching
        const response = await fetch(`/api/demos/${id}`, {
          cache: 'no-store',
        })
        
        if (!response.ok) {
          // Retry logic (sessiz)
          if (retryCount < maxRetries && isMounted) {
            retryCount++
            await new Promise(resolve => setTimeout(resolve, 500))
            return fetchDemo()
          }
          
          if (isMounted) {
            setError(true)
            setDemo(null)
            setLoading(false)
          }
          return
        }
        
        const data = await response.json()
        
        if (!isMounted) return
        
        if (data.demo) {
          setDemo(data.demo)
          setError(false)
          
          // Update page title dynamically
          if (typeof window !== 'undefined') {
            document.title = `${data.demo.title} - Demo | Ajans`
          }
        } else {
          setDemo(null)
          setError(true)
        }
      } catch (err) {
        // Network error - retry
        if (retryCount < maxRetries && isMounted) {
          retryCount++
          // Sessiz retry - console'a log yazmıyoruz
          await new Promise(resolve => setTimeout(resolve, 500))
          return fetchDemo()
        }
        
        if (isMounted) {
          // Sadece production'da ve gerçekten başarısız olduğunda log
          if (process.env.NODE_ENV === 'production') {
            console.error("Demo yüklenemedi:", id)
          }
          setError(true)
          setDemo(null)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchDemo()

    return () => {
      isMounted = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !demo) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Demo Bulunamadı</h1>
          <p className="text-muted-foreground">Aradığınız demo mevcut değil veya kaldırılmış olabilir.</p>
          <Link href="/demolarimiz">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Demolara Dön
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const whatsappMessage = `Merhaba, ${demo.title} hakkında bilgi almak istiyorum.`
  const whatsappUrl = `https://wa.me/905551234567?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex-1">
        {/* Back Button */}
        <section className="border-b border-border">
          <div className="container mx-auto px-4 py-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Geri Dön
              </Link>
            </Button>
          </div>
        </section>

        {/* Hero Section with Large Image */}
        <section className="border-b border-border">
          <div className="container mx-auto px-4 py-12">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="order-2 lg:order-1">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-muted">
                  <Image
                    src={demo.images[0] || "/placeholder.svg"}
                    alt={demo.title}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Demo Info */}
              <div className="order-1 flex flex-col justify-center lg:order-2">
                <Badge className="mb-4 w-fit">{demo.category}</Badge>

                <h1 className="mb-4 text-4xl font-bold text-balance lg:text-5xl">{demo.title}</h1>

                <p className="mb-6 text-lg text-muted-foreground leading-relaxed">{demo.description}</p>

                <div className="mb-8 rounded-lg border border-border bg-muted/30 p-6">
                  <div className="text-3xl font-bold">{demo.price.toLocaleString("tr-TR")} ₺</div>
                  <p className="text-sm text-muted-foreground">Tek seferlik ödeme</p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  {demo.demo_url && (
                    <Button asChild size="lg" className="flex-1">
                      <a href={demo.demo_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Canlı Demo
                      </a>
                    </Button>
                  )}
                  <Button asChild size="lg" variant="outline" className="flex-1 bg-transparent">
                    <Link href="/iletisim">İletişime Geç</Link>
                  </Button>
                </div>

                <div className="mt-4">
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full bg-[#25D366] text-white hover:bg-[#20BA5A] hover:text-white border-[#25D366]"
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      WhatsApp ile İletişime Geç
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Teknolojiler Section */}
        <section className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-8 text-3xl font-bold">Teknolojiler</h2>
            <div className="flex flex-wrap gap-3">
              {demo.technologies.map((tech, index) => (
                <Badge key={index} variant="secondary" className="px-4 py-2 text-base">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Image Gallery Section */}
        <section className="border-b border-border">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-8 text-3xl font-bold">Galeri</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {demo.images.map((image, index) => (
                <div key={index} className="relative aspect-video overflow-hidden rounded-lg border border-border">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${demo.title} - ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-b border-border">
          <div className="container mx-auto px-4 py-16">
            <h2 className="mb-8 text-3xl font-bold">Özellikler</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {demo.features.map((feature, index) => (
                <Card key={index} className="border-border">
                  <CardContent className="flex items-start gap-3 p-6">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium leading-relaxed">{feature}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <CommentSection demoId={id} />
        </section>

        {/* CTA Section */}
        <section className="border-t border-border bg-muted/30">
          <div className="container mx-auto px-4 py-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance">Projenizi Hayata Geçirin</h2>
            <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
              Size özel çözümler için bizimle iletişime geçin
            </p>
            <Button asChild size="lg">
              <Link href="/iletisim">Teklif Alın</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
