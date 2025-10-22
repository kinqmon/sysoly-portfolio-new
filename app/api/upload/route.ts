import { type NextRequest, NextResponse } from "next/server"
import { writeFile, mkdir } from "fs/promises"
import { join } from "path"
import { existsSync } from "fs"
import sharp from "sharp"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "Dosya bulunamadı" }, { status: 400 })
    }

    // Dosya boyutu kontrolü yok - büyük dosyaları otomatik olarak optimize edeceğiz
    console.log(`📦 Upload: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`)

    // Dosya tipi kontrolü
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Sadece resim dosyaları yüklenebilir" }, { status: 400 })
    }

    // Benzersiz dosya adı oluştur (WebP olarak)
    const timestamp = Date.now()
    const randomString = Math.random().toString(36).substring(2, 15)
    const fileName = `${timestamp}-${randomString}.webp`

    // Public/uploads klasörünü oluştur (yoksa)
    const uploadsDir = join(process.cwd(), 'public', 'uploads')
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true })
    }

    // Dosyayı WebP'ye çevir ve optimize et
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    
    // Dosya boyutuna göre dinamik kalite ayarı (YÜKSEK KALİTE)
    const fileSizeMB = file.size / 1024 / 1024
    let quality = 92 // Yüksek kalite için 92
    let maxWidth = 2560 // 2K çözünürlük
    
    if (fileSizeMB > 15) {
      quality = 85  // Çok büyük dosyalar için bile yüksek kalite
      maxWidth = 2048
      console.log(`⚠️  Büyük dosya (${fileSizeMB.toFixed(2)}MB), kalite: ${quality}, max genişlik: ${maxWidth}`)
    } else if (fileSizeMB > 8) {
      quality = 88
      maxWidth = 2304
      console.log(`⚠️  Orta dosya (${fileSizeMB.toFixed(2)}MB), kalite: ${quality}, max genişlik: ${maxWidth}`)
    } else {
      console.log(`✅ Normal dosya (${fileSizeMB.toFixed(2)}MB), kalite: ${quality}, max genişlik: ${maxWidth}`)
    }
    
    const optimizedBuffer = await sharp(buffer)
      .resize(maxWidth, null, { // Yükseklik otomatik (aspect ratio korunur)
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ 
        quality: quality,
        effort: 4, // 4 = iyi kalite + makul hız dengesi
        smartSubsample: false, // Renk kalitesini artır
        nearLossless: false, // Tam lossy ama yüksek kalite
      })
      .toBuffer()
    
    console.log(`✅ Optimize edildi: ${(optimizedBuffer.byteLength / 1024).toFixed(2)} KB`)
    
    const filePath = join(uploadsDir, fileName)
    await writeFile(filePath, optimizedBuffer)

    // Public URL oluştur
    const url = `/uploads/${fileName}`

    return NextResponse.json({
      url,
      filename: file.name,
      size: file.size,
      type: file.type,
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Yükleme başarısız" }, { status: 500 })
  }
}
