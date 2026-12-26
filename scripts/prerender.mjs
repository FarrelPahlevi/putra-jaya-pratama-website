import fs from 'node:fs/promises'
import {
  render, CONTACT, getWhatsAppUrl, SITE, SHARE_IMAGE, PAGES, NOT_FOUND, SERVICES_LIST, absoluteUrl, structuredData,
} from '../dist-ssr/entry-server.js'

const dist = new URL('../dist/', import.meta.url)
const template = await fs.readFile(new URL('index.html', dist), 'utf8')

const fallback = `<noscript>
  <style>.minimal-header button,.minimal-site button,.project-filter-area{display:none!important}.pjp-static-navigation{position:relative}.minimal-header{position:relative}.minimal-hero{padding-top:48px}.project-gallery-section{padding-top:48px}</style>
  <nav class="pjp-static-navigation" aria-label="Navigasi tanpa JavaScript">
    <a href="/#beranda">Beranda</a><a href="/#layanan">Layanan</a><a href="/galeri-proyek">Galeri Proyek</a><a href="/#tentang">Tentang Kami</a><a href="#ringkasan-manual">Tulis kebutuhan proyek</a>
  </nav>
</noscript>`
const summary = `<noscript>
  <section id="ringkasan-manual" class="pjp-static-summary" aria-labelledby="ringkasan-manual-title"><div>
    <h2 id="ringkasan-manual-title">Tulis kebutuhan proyek</h2>
    <p>JavaScript sedang dinonaktifkan. Anda tetap bisa membaca layanan dan membuka foto proyek. Untuk menyiapkan konsultasi, lengkapi ringkasan di bawah lalu salin melalui menu perangkat.</p>
    <p>Ringkasan tidak dikirim otomatis. Setelah menyalinnya, buka <a href="${getWhatsAppUrl()}" target="_blank" rel="noopener noreferrer">WhatsApp PJP: ${CONTACT.whatsappDisplay}</a> untuk memeriksa dan mengirim pesan.</p>
    <label for="ringkasan-manual-text">Ringkasan untuk konsultasi</label>
    <textarea id="ringkasan-manual-text" rows="9">Nama atau penanggung jawab:
Jenis pekerjaan:
Lokasi pekerjaan:
Perkiraan luas:
Rencana pengerjaan:
Keterangan: </textarea>
  </div></section>
</noscript>`

const escapeAttribute = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Fails the build instead of silently publishing a page with the wrong metadata.
function replaceOnce(html, pattern, value) {
  const found = html.match(new RegExp(pattern.source, 'g'))?.length ?? 0
  if (found !== 1) throw new Error(`Expected one match for ${pattern}, found ${found}`)
  return html.replace(pattern, () => value)
}

function buildPage(pathname, { title, description }, robots, head = '') {
  const safeTitle = escapeAttribute(title)
  const safeDescription = escapeAttribute(description)
  let html = replaceOnce(template, /<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
  for (const [attribute, name, value] of [
    ['name', 'description', safeDescription],
    ['name', 'robots', robots],
    ['property', 'og:title', safeTitle],
    ['property', 'og:description', safeDescription],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', safeTitle],
    ['name', 'twitter:description', safeDescription],
  ]) html = replaceOnce(html, new RegExp(`<meta\\s+${attribute}="${name}"[^>]*>`), `<meta ${attribute}="${name}" content="${value}" />`)
  html = replaceOnce(html, /<\/head>/, `${head}</head>`)
  return replaceOnce(html, /<div id="root"><\/div>/, `${fallback}<div id="root">${render(pathname)}</div>${summary}`)
}

const image = absoluteUrl(SHARE_IMAGE.path)
await fs.access(new URL('.' + SHARE_IMAGE.path, dist))

for (const page of Object.values(PAGES)) {
  const url = absoluteUrl(page.path)
  const html = buildPage(page.path, page, SITE.indexable ? 'index,follow,max-image-preview:large' : 'noindex,nofollow', `  <link rel="canonical" href="${url}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="${SHARE_IMAGE.width}" />
    <meta property="og:image:height" content="${SHARE_IMAGE.height}" />
    <meta property="og:image:alt" content="${escapeAttribute(SHARE_IMAGE.alt)}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json">${JSON.stringify(structuredData(page, SERVICES_LIST)).replace(/</g, '\\u003c')}</script>
  `)
  if (page.path === '/') {
    await fs.writeFile(new URL('index.html', dist), html)
  } else {
    const name = page.path.slice(1)
    await fs.mkdir(new URL(`${name}/`, dist), { recursive: true })
    // Vite's clean-URL fallback checks the .html file before the SPA index.
    await fs.writeFile(new URL(`${name}.html`, dist), html)
    await fs.writeFile(new URL(`${name}/index.html`, dist), html)
  }
  console.log(`Prerendered ${page.path}`)
}

// Cloudflare Pages serves this file with a 404 status for unknown addresses.
await fs.writeFile(new URL('404.html', dist), buildPage('/404', NOT_FOUND, 'noindex'))

// Crawling stays allowed while noindex is on: a crawler has to read the page to see the noindex.
await fs.writeFile(new URL('robots.txt', dist), `User-agent: *
Allow: /
${SITE.indexable ? `
Sitemap: ${absoluteUrl('/sitemap.xml')}
` : ''}`)
await fs.writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.values(PAGES).map(page => `  <url><loc>${absoluteUrl(page.path)}</loc></url>`).join('\n')}
</urlset>
`)
console.log(`Wrote 404.html, robots.txt and sitemap.xml (indexable: ${SITE.indexable})`)
