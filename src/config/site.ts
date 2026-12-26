import { CONTACT } from './contact'

/**
 * Satu-satunya tempat untuk alamat website dan izin tampil di mesin pencari.
 * Saat domain sendiri aktif: ganti `url`. Setelah pemilik setuju website dibuka ke Google: ubah `indexable` ke true.
 */
export const SITE: { url: string; name: string; indexable: boolean } = {
  url: 'https://putra-jaya-pratama.pages.dev',
  name: 'Putra Jaya Pratama',
  indexable: false,
}

export const SHARE_IMAGE = {
  path: '/assets/brand/pjp-share.jpg',
  width: 1200,
  height: 630,
  alt: 'Jalan aspal lurus di antara deretan pohon, dengan logo Putra Jaya Pratama.',
}

export type PageMeta = { path: string; title: string; description: string }

export const PAGES = {
  home: {
    path: '/',
    title: 'Putra Jaya Pratama | Jasa Pengaspalan dan Konstruksi Jalan',
    description: 'Putra Jaya Pratama melayani pengaspalan hotmix, paving block, cut and fill, cor beton, saluran U-Ditch, dan resapan air.',
  },
  gallery: {
    path: '/galeri-proyek',
    title: 'Galeri Proyek | Putra Jaya Pratama',
    description: 'Foto pengaspalan dan pekerjaan jalan Putra Jaya Pratama. Lihat dokumentasi pekerjaan berdasarkan jenis layanan.',
  },
} satisfies Record<string, PageMeta>

export const NOT_FOUND = {
  title: 'Halaman tidak ditemukan | Putra Jaya Pratama',
  description: 'Halaman yang Anda buka tidak ada di website Putra Jaya Pratama.',
}

export const absoluteUrl = (path: string) => SITE.url + path

/** Data usaha untuk mesin pencari. Isi hanya fakta yang juga tampil di website; alamat dan jam kerja menyusul setelah dikonfirmasi. */
export function structuredData(page: PageMeta, services: { title: string; summary: string }[]) {
  const organizationId = absoluteUrl('/#usaha')
  const websiteId = absoluteUrl('/#website')
  const pageUrl = absoluteUrl(page.path)
  const isHome = page.path === '/'

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: SITE.name,
        url: absoluteUrl('/'),
        logo: absoluteUrl('/assets/brand/pjp-logo.png'),
        description: PAGES.home.description,
        telephone: '+' + CONTACT.whatsappNumber,
        sameAs: [CONTACT.instagramUrl],
      },
      { '@type': 'WebSite', '@id': websiteId, name: SITE.name, url: absoluteUrl('/'), inLanguage: 'id', publisher: { '@id': organizationId } },
      {
        '@type': isHome ? 'WebPage' : 'CollectionPage',
        '@id': pageUrl + '#halaman',
        url: pageUrl,
        name: page.title,
        description: page.description,
        inLanguage: 'id',
        isPartOf: { '@id': websiteId },
        about: { '@id': organizationId },
      },
      ...(isHome
        ? services.map(service => ({
            '@type': 'Service',
            name: service.title,
            description: service.summary,
            provider: { '@id': organizationId },
          }))
        : [{
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Beranda', item: absoluteUrl('/') },
              { '@type': 'ListItem', position: 2, name: 'Galeri Proyek', item: pageUrl },
            ],
          }]),
    ],
  }
}
