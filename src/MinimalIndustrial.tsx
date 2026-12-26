import React, { useEffect } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { SERVICES_LIST } from './data/mockData'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { WorkSequence } from './components/WorkSequence'
import { EditorialGallery } from './components/EditorialGallery'
import { SERVICE_ILLUSTRATIONS } from './data/serviceIllustrations'
import { useSiteMotion } from './motion/useSiteMotion'
import { CONTACT, getWhatsAppUrl } from './config/contact'
import './work-sequence.css'
import './home-final-sections.css'

type Props = {
  onOpenInquiry: (serviceName?: string) => void
}

const QUESTIONS = [
  { question: 'Apa yang perlu saya siapkan?', answer: 'Cukup tiga hal: pekerjaan yang dibutuhkan, lokasinya, dan perkiraan luas jika sudah ada.' },
  { question: 'Ukurannya belum tahu. Bisa tetap bertanya?', answer: 'Bisa. Sampaikan yang Anda ketahui dulu. Sisanya kita bahas bersama.' },
  { question: 'Apa yang memengaruhi penawaran?', answer: 'Untuk pengaspalan hotmix: kondisi dasar, ketebalan rencana, luas area, dan penggunaan jalan. Semuanya perlu dilihat sebelum penawaran dibuat.' },
  { question: 'Setelah pekerjaan selesai, apa lagi?', answer: 'Kami memeriksa hasilnya bersama Anda, mengacu pada target dan persyaratan yang sudah disepakati.' },
]

export const MinimalIndustrial: React.FC<Props> = ({ onOpenInquiry }) => {
  const motionRoot = useSiteMotion()
  useEffect(() => {
    if (window.location.hash) {
      requestAnimationFrame(() => {
        const target = document.getElementById(window.location.hash.slice(1))
        target?.scrollIntoView({ behavior: 'auto', block: 'start' })
      })
    }
  }, [])

  const goTo = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    const section = document.getElementById(target.slice(1))
    if (!section) return
    event.preventDefault()
    section.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
    window.history.replaceState(null, '', target)
    section.focus({ preventScroll: true })
  }

  return (
    <div ref={motionRoot} className="minimal-site">
      <a className="minimal-skip" href="#main">Lewati ke konten</a>
      <SiteHeader onOpenInquiry={onOpenInquiry} />

      <main id="main" tabIndex={-1}>
        <section className="minimal-hero" id="beranda" tabIndex={-1} aria-labelledby="minimal-hero-title">
          <img className="minimal-hero__image" src="/assets/pjp-preview/asphalt-access-preview.webp"
            srcSet="/assets/pjp-preview/asphalt-access-preview-400.webp 400w, /assets/pjp-preview/asphalt-access-preview-700.webp 700w, /assets/pjp-preview/asphalt-access-preview.webp 1200w"
            sizes="max(100vw, 134svh)" alt="Area jalan akses dengan permukaan beraspal." width={1200} height={900}
            fetchPriority="high" />
          <div className="minimal-hero__shade" aria-hidden="true" />
          <div className="minimal-container minimal-hero__content">
            <div className="minimal-kicker minimal-kicker--light">
              <span className="minimal-kicker__line" /> PUTRA JAYA PRATAMA / KONSTRUKSI JALAN
            </div>
            <h1 id="minimal-hero-title"><span className="motion-hero-line" data-hero-line>Pengaspalan dan</span><br /><em className="motion-hero-line" data-hero-line>konstruksi jalan</em></h1>
            <p data-hero-support>Kami melayani pengaspalan hotmix, perkerasan, dan pekerjaan pendukung jalan. Ceritakan kondisi lokasi dan rencana Anda.</p>
            <div className="minimal-hero__buttons" data-hero-support>
              <a className="minimal-button minimal-button--primary" href="#layanan" onClick={(event) => goTo(event, '#layanan')}>
                Lihat layanan <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <button type="button" className="minimal-button minimal-button--outline"
                onClick={() => onOpenInquiry()}>Isi kebutuhan proyek <ArrowRight size={17} aria-hidden="true" /></button>
            </div>
          </div>
        </section>

        <section id="layanan" tabIndex={-1} className="minimal-services minimal-section" aria-labelledby="minimal-services-title">
          <div className="minimal-container">
            <div className="minimal-section-heading minimal-section-heading--center">
              <span className="minimal-kicker">01 / LAYANAN</span>
              <h2 id="minimal-services-title" data-motion="title">Pekerjaan yang<br /><em>kami tangani.</em></h2>
              <p data-motion="copy">Setiap lokasi punya kebutuhan yang berbeda. Kami menyesuaikan jenis pekerjaan dengan kondisi di lapangan.</p>
            </div>
            <div className="minimal-service-grid">
              {SERVICES_LIST.map((service, index) => {
                const illustration = SERVICE_ILLUSTRATIONS[service.id]
                const asset = '/assets/services/' + illustration.file
                return (
                  <article key={service.id} className="minimal-service"
                    aria-labelledby={'service-' + service.id}>
                    <div className="minimal-service__visual" data-motion="illustration" data-motion-order={index}>
                      <img
                        src={asset + '-800.webp'}
                        srcSet={asset + '-400.webp 400w, ' + asset + '-800.webp 800w'}
                        sizes="(min-width: 1100px) 340px, (min-width: 800px) 340px, (min-width: 520px) calc((90vw - 32px) / 2), (min-width: 380px) 304px, calc(100vw - 32px)"
                        width={800} height={640}
                        loading="lazy" decoding="async"
                        alt={illustration.alt}
                      />
                    </div>
                    <h3 id={'service-' + service.id}>
                      <a href="#kontak" className="minimal-service__inquiry" data-service={service.id} aria-haspopup="dialog"
                        aria-label={'Konsultasi ' + service.title} onClick={event => { event.preventDefault(); onOpenInquiry(service.title) }}>
                        {service.title} <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    </h3>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <WorkSequence />

        <EditorialGallery />

        <section id="kontak" tabIndex={-1} className="home-start" aria-labelledby="home-start-title">
          <div className="minimal-container minimal-container--wide home-start__grid">
            <div className="home-start__main">
              <h2 id="home-start-title">Sebelum <em>mulai.</em></h2>
              <p>Ceritakan pekerjaan yang Anda butuhkan. Kita bahas kondisi lapangan dan rencana pengerjaannya bersama.</p>
              <button className="minimal-button minimal-button--primary home-start__action" type="button" onClick={() => onOpenInquiry()} aria-haspopup="dialog">
                Ceritakan kebutuhan proyek <ArrowUpRight size={19} aria-hidden="true" />
              </button>
            </div>
            <div className="home-start__questions">
              {QUESTIONS.map(({ question, answer }, index) => (
                <details key={question} open={index === 0}>
                  <summary>{question}<ChevronDown size={22} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
          <noscript>
            <p className="minimal-container minimal-container--wide home-start__fallback">
              Anda dapat langsung menghubungi <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">WhatsApp PJP: {CONTACT.whatsappDisplay}</a>.
            </p>
          </noscript>
        </section>
      </main>

      <SiteFooter onOpenInquiry={onOpenInquiry} />
    </div>
  )
}
