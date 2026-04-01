package com.utilit

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.pdf.PdfDocument
import android.graphics.pdf.PdfRenderer
import android.os.ParcelFileDescriptor
import com.facebook.react.bridge.*
import com.facebook.react.module.annotations.ReactModule
import java.io.File
import java.io.FileOutputStream

@ReactModule(name = PdfUtilsModule.NAME)
class PdfUtilsModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    companion object {
        const val NAME = "PdfUtilsModule"
    }

    override fun getName(): String = NAME

    /**
     * PDF → Images: Extract each page as JPG
     */
    @ReactMethod
    fun pdfToImages(pdfPath: String, outputDir: String, promise: Promise) {
        try {
            val file = resolveFile(pdfPath)
            if (!file.exists()) {
                promise.reject("ERROR", "PDF file not found: $pdfPath")
                return
            }

            val outDir = File(outputDir)
            if (!outDir.exists()) outDir.mkdirs()

            val fd = ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY)
            val renderer = PdfRenderer(fd)
            val pageCount = renderer.pageCount
            val paths = Arguments.createArray()

            for (i in 0 until pageCount) {
                val page = renderer.openPage(i)
                // Render at 2x for quality
                val width = page.width * 2
                val height = page.height * 2
                val bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
                bitmap.eraseColor(Color.WHITE)
                page.render(bitmap, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY)
                page.close()

                val outputFile = File(outDir, "page_${String.format("%03d", i + 1)}.jpg")
                FileOutputStream(outputFile).use { out ->
                    bitmap.compress(Bitmap.CompressFormat.JPEG, 90, out)
                }
                bitmap.recycle()
                paths.pushString(outputFile.absolutePath)
            }

            renderer.close()
            fd.close()

            val result = Arguments.createMap()
            result.putInt("pageCount", pageCount)
            result.putArray("paths", paths)
            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("ERROR", "PDF to images failed: ${e.message}")
        }
    }

    /**
     * Images → PDF: Combine image files into a single PDF
     */
    @ReactMethod
    fun imagesToPdf(imagePaths: ReadableArray, outputPath: String, promise: Promise) {
        try {
            val document = PdfDocument()

            for (i in 0 until imagePaths.size()) {
                val imgPath = imagePaths.getString(i) ?: continue
                val imgFile = resolveFile(imgPath)
                if (!imgFile.exists()) continue

                val bitmap = BitmapFactory.decodeFile(imgFile.absolutePath) ?: continue

                // A4 proportions: 595 x 842 points
                val pageWidth = 595
                val pageHeight = 842

                val pageInfo = PdfDocument.PageInfo.Builder(pageWidth, pageHeight, i + 1).create()
                val page = document.startPage(pageInfo)
                val canvas: Canvas = page.canvas

                // Scale image to fit page while maintaining aspect ratio
                val scaleX = pageWidth.toFloat() / bitmap.width
                val scaleY = pageHeight.toFloat() / bitmap.height
                val scale = minOf(scaleX, scaleY)

                val scaledWidth = (bitmap.width * scale).toInt()
                val scaledHeight = (bitmap.height * scale).toInt()
                val left = (pageWidth - scaledWidth) / 2
                val top = (pageHeight - scaledHeight) / 2

                canvas.drawColor(Color.WHITE)
                val destRect = android.graphics.Rect(left, top, left + scaledWidth, top + scaledHeight)
                canvas.drawBitmap(bitmap, null, destRect, null)

                document.finishPage(page)
                bitmap.recycle()
            }

            val outFile = File(outputPath)
            outFile.parentFile?.mkdirs()
            FileOutputStream(outFile).use { out ->
                document.writeTo(out)
            }
            document.close()

            val result = Arguments.createMap()
            result.putString("path", outFile.absolutePath)
            result.putInt("pageCount", imagePaths.size())
            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("ERROR", "Images to PDF failed: ${e.message}")
        }
    }

    /**
     * PDF → Text: Extract text content from PDF
     * Uses PdfRenderer to render pages, but actual text extraction
     * requires parsing the PDF content streams.
     * This implementation reads basic text using Android's built-in PDF parsing.
     */
    @ReactMethod
    fun pdfToText(pdfPath: String, outputPath: String, promise: Promise) {
        try {
            val file = resolveFile(pdfPath)
            if (!file.exists()) {
                promise.reject("ERROR", "PDF file not found: $pdfPath")
                return
            }

            // Use PdfRenderer to get page count and basic info
            val fd = ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY)
            val renderer = PdfRenderer(fd)
            val pageCount = renderer.pageCount

            val sb = StringBuilder()
            sb.appendLine("=== PDF Document ===")
            sb.appendLine("Pages: $pageCount")
            sb.appendLine()

            // Try to extract text using content stream parsing
            try {
                val inputStream = file.inputStream()
                val bytes = inputStream.readBytes()
                inputStream.close()
                val content = String(bytes, Charsets.ISO_8859_1)

                // Basic PDF text extraction - find text between BT/ET operators
                val textPattern = Regex("""\((.*?)\)\s*Tj""")
                val matches = textPattern.findAll(content)
                val extractedText = matches.map { it.groupValues[1] }.joinToString(" ")

                if (extractedText.isNotBlank()) {
                    sb.appendLine(extractedText)
                } else {
                    // Try another pattern for hex-encoded text
                    val hexPattern = Regex("""<([0-9A-Fa-f]+)>\s*Tj""")
                    val hexMatches = hexPattern.findAll(content)
                    for (match in hexMatches) {
                        val hex = match.groupValues[1]
                        try {
                            val decoded = hex.chunked(2).map { it.toInt(16).toChar() }.joinToString("")
                            sb.append(decoded)
                            sb.append(" ")
                        } catch (_: Exception) {}
                    }

                    if (sb.toString().trim().endsWith("===")) {
                        sb.appendLine("[Text extraction limited - PDF may contain only images or complex encoding]")
                        sb.appendLine("Tip: Use PDF → Images for scanned documents")
                    }
                }
            } catch (_: Exception) {
                sb.appendLine("[Could not extract text from this PDF]")
            }

            renderer.close()
            fd.close()

            val outFile = File(outputPath)
            outFile.parentFile?.mkdirs()
            outFile.writeText(sb.toString())

            val result = Arguments.createMap()
            result.putString("path", outFile.absolutePath)
            result.putString("text", sb.toString())
            result.putInt("pageCount", pageCount)
            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("ERROR", "PDF to text failed: ${e.message}")
        }
    }

    /**
     * Get PDF info (page count)
     */
    @ReactMethod
    fun getPdfInfo(pdfPath: String, promise: Promise) {
        try {
            val file = resolveFile(pdfPath)
            if (!file.exists()) {
                promise.reject("ERROR", "PDF not found")
                return
            }
            val fd = ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY)
            val renderer = PdfRenderer(fd)
            val result = Arguments.createMap()
            result.putInt("pageCount", renderer.pageCount)
            if (renderer.pageCount > 0) {
                val page = renderer.openPage(0)
                result.putInt("width", page.width)
                result.putInt("height", page.height)
                page.close()
            }
            renderer.close()
            fd.close()
            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("ERROR", e.message)
        }
    }

    private fun resolveFile(path: String): File {
        // Handle content:// URIs by copying to temp
        if (path.startsWith("content://")) {
            val uri = android.net.Uri.parse(path)
            val tempFile = File.createTempFile("pdf_input_", ".pdf", reactContext.cacheDir)
            reactContext.contentResolver.openInputStream(uri)?.use { input ->
                FileOutputStream(tempFile).use { output ->
                    input.copyTo(output)
                }
            }
            return tempFile
        }
        // Handle file:// prefix
        val cleanPath = path.removePrefix("file://")
        return File(cleanPath)
    }
}
