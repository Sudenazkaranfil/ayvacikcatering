/** Testler için küçük statik sunucu: serve(dir) → { url, close } */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.txt': 'text/plain', '.xml': 'application/xml' }

export function serve(dir, port = 0) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
      if (p.endsWith('/')) p += 'index.html'
      const file = path.join(dir, p)
      if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('404') }
      const type = TYPES[path.extname(file)] || 'application/octet-stream'
      // Gerçek barındırma gibi: metin dosyaları gzip, /_nuxt/ (içerik hash'li) uzun önbellek
      const headers = { 'Content-Type': type, 'Cache-Control': p.startsWith('/_nuxt/') || p.startsWith('/fonts/') ? 'public, max-age=31536000, immutable' : 'no-cache' }
      if (/text|javascript|json|xml|svg/.test(type) && /gzip/.test(req.headers['accept-encoding'] || '')) {
        res.writeHead(200, { ...headers, 'Content-Encoding': 'gzip', 'Vary': 'Accept-Encoding' })
        return fs.createReadStream(file).pipe(zlib.createGzip()).pipe(res)
      }
      res.writeHead(200, headers)
      fs.createReadStream(file).pipe(res)
    })
    server.listen(port, '127.0.0.1', () => resolve({ url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() }))
  })
}
