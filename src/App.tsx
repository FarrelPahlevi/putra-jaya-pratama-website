import React, { useState } from 'react'
import './minimal-industrial.css'
import './project-gallery.css'
import './inquiry-modal.css'
import { MinimalIndustrial } from './MinimalIndustrial'
import { GalleryPage } from './GalleryPage'
import { NotFoundPage } from './NotFoundPage'
import { InquiryModal } from './components/InquiryModal'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'

export const App: React.FC<{ pathname?: string }> = ({ pathname }) => {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)
  const [defaultInquiryService, setDefaultInquiryService] = useState<string | undefined>()
  const route = (pathname ?? (typeof window === 'undefined' ? '/' : window.location.pathname))
    .replace(/(\/index)?\.html$/, '').replace(/\/+$/, '')

  const handleOpenInquiry = (serviceName?: string) => {
    setDefaultInquiryService(serviceName)
    setIsInquiryOpen(true)
  }

  return (
    <>
      {route === '' ? <MinimalIndustrial onOpenInquiry={handleOpenInquiry} />
        : route === '/galeri-proyek' ? <GalleryPage onOpenInquiry={handleOpenInquiry} />
          : <NotFoundPage onOpenInquiry={handleOpenInquiry} />}
      <InquiryModal isOpen={isInquiryOpen}
        defaultService={defaultInquiryService}
        onClose={() => setIsInquiryOpen(false)}
      />
      <FloatingWhatsApp isInquiryOpen={isInquiryOpen} />
    </>
  )
}

export default App
