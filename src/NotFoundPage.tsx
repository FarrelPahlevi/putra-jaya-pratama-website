import React, { useEffect } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { NOT_FOUND } from './config/site'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import './not-found.css'

type Props = { onOpenInquiry: (serviceName?: string) => void }

export const NotFoundPage: React.FC<Props> = ({ onOpenInquiry }) => {
  useEffect(() => { document.title = NOT_FOUND.title }, [])

  return (
    <div className="minimal-site not-found-page">
      <a className="minimal-skip" href="#main">Lewati ke konten</a>
      <SiteHeader onOpenInquiry={onOpenInquiry} subPage />
      <main id="main" tabIndex={-1} className="not-found" aria-labelledby="not-found-title">
        <div className="minimal-container">
          <h1 id="not-found-title">Halaman ini <em>tidak ada.</em></h1>
          <p>Alamatnya mungkin salah ketik atau sudah berubah. Anda bisa kembali ke Beranda atau melihat foto pekerjaan kami.</p>
          <div className="not-found__actions">
            <a className="minimal-button minimal-button--primary" href="/">Ke Beranda <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="not-found__link" href="/galeri-proyek">Lihat Galeri Proyek <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </main>
      <SiteFooter subPage />
    </div>
  )
}
