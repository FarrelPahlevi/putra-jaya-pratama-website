import { PROJECT_PHOTOS, type ProjectPhoto } from './projectGallery'

/**
 * Susunan halaman Galeri Proyek.
 * Dipisah dari projectGallery.ts karena file itu ditulis ulang oleh skrip impor.
 * Kalau arsip diimpor ulang dan nomornya berubah, cek lagi kedua daftar di bawah.
 */

/** Foto yang sama dengan arsip lain (terkirim dua kali). File dan datanya tetap ada, hanya tidak ditampilkan. */
const REPEATED = new Set((
  '028 032 042 045 047 048 051 052 053 055 056 057 058 059 060 061 062 063 065 066 068 069 070 071 ' +
  '072 073 074 075 076 078 080 081 090 127 128 130 131 133 135 136 137 139 140 141 143 147 148 149'
).split(' '))

/** Foto yang tampil lebih dulu. Sisanya mengikuti urutan arsip. */
const FIRST = (
  '024 044 088 035 083 007 021 084 109 100 117 016 ' +
  '040 150 102 091 013 105 089 120 144 029 118 129'
).split(' ')

const archiveNumber = (photo: ProjectPhoto) => photo.id.replace('arsip-', '')
const isTall = (photo: ProjectPhoto) => photo.height > photo.width

/** Tiap pola berisi dua foto tegak dan dua melebar, sehingga pas di grid tiga maupun dua kolom. */
const PATTERNS = ['TWTW', 'WTTW', 'TTWW']

const arrange = (photos: ProjectPhoto[]) => {
  const rank = (photo: ProjectPhoto) => {
    const index = FIRST.indexOf(archiveNumber(photo))
    return index === -1 ? FIRST.length : index
  }
  const sorted = [...photos].sort((a, b) => rank(a) - rank(b))
  const tall = sorted.filter(isTall)
  const wide = sorted.filter(photo => !isTall(photo))
  const arranged: ProjectPhoto[] = []

  for (let block = 0; tall.length >= 2 && wide.length >= 2; block++) {
    for (const shape of PATTERNS[block % PATTERNS.length]) {
      arranged.push((shape === 'T' ? tall : wide).shift()!)
    }
  }
  return [...arranged, ...wide, ...tall]
}

const serviceIds = [...new Set(PROJECT_PHOTOS.map(photo => photo.serviceId))]

export const GALLERY_PHOTOS = serviceIds.flatMap(serviceId =>
  arrange(PROJECT_PHOTOS.filter(photo => photo.serviceId === serviceId && !REPEATED.has(archiveNumber(photo)))))

export { isTall }
