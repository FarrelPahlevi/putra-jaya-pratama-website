import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react'
import { PROJECT_PHOTOS, projectPhotoSrcSet } from '../data/projectGallery'
import { usePhotoLightbox } from './usePhotoLightbox'

const editorialSelection = [
  { archive: '083', label: 'Jalan akses', alt: 'Jalan beraspal dengan kanstin hitam putih, dokumentasi asli PJP arsip 083', position: '40% 0%' },
  { archive: '029', label: 'Pekerjaan di lapangan', alt: 'Pekerja di jalan yang sedang diaspal di bawah pepohonan, arsip PJP 029', position: '50% 55%' },
  { archive: '150', label: 'Jalan yang baru diaspal', alt: 'Jalan aspal di antara deretan pohon dengan pekerja dan alat pemadat, arsip PJP 150', position: '38% 50%' },
]

const photos = editorialSelection.flatMap(selection => {
  const photo = PROJECT_PHOTOS.find(photo => photo.id === 'arsip-' + selection.archive)
  return photo ? [{ ...photo, ...selection }] : []
})

const wideSizes = '(max-width: 760px) 90vw, (max-width: 1600px) 60vw, 950px'
const tallSizes = '(max-width: 760px) 90vw, (max-width: 1600px) 31vw, 470px'

export function EditorialGallery() {
  const { activeIndex, dialogProps, openPhoto, closePhoto, movePhoto } = usePhotoLightbox(photos.length)
  const activePhoto = activeIndex === null ? undefined : photos[activeIndex]

  const renderPhoto = (photo: typeof photos[number], index: number, sizes: string) => (
    <a className="home-gallery__photo" key={photo.id} href={photo.image}
      aria-label={'Perbesar foto: ' + photo.label + ', arsip ' + photo.archive} aria-haspopup="dialog"
      data-motion="photo" data-motion-order={index} onClick={event => openPhoto(index, event)}>
      <img src={photo.image} srcSet={projectPhotoSrcSet(photo)} sizes={sizes}
        width={photo.width} height={photo.height} alt={photo.alt}
        loading="lazy" decoding="async" style={{ objectPosition: photo.position }} />
      <span className="home-gallery__zoom" aria-hidden="true"><Maximize2 size={18} /></span>
    </a>
  )

  return (
    <section className="home-gallery" id="proyek" tabIndex={-1} aria-labelledby="home-gallery-title">
      <div className="minimal-container minimal-container--wide" data-avoid-floating-contact>
        {photos.length === 3 && (
          <div className="home-gallery__photos">
            <div className="home-gallery__wide">{renderPhoto(photos[0], 0, wideSizes)}</div>
            <div className="home-gallery__tall">{renderPhoto(photos[1], 1, tallSizes)}</div>
            <div className="home-gallery__words">
              <h2 id="home-gallery-title">Pengaspalan.<br /><span>Dari dekat.</span></h2>
              <p>Permukaan, proses, dan orang-orang di lapangan. Pilihan dokumentasi asli Putra Jaya Pratama.</p>
              <a className="home-gallery__link" href="/galeri-proyek">
                Buka galeri proyek <ArrowUpRight size={22} aria-hidden="true" />
              </a>
            </div>
            <div className="home-gallery__small">{renderPhoto(photos[2], 2, tallSizes)}</div>
          </div>
        )}
      </div>

      <dialog className="editorial-lightbox" aria-labelledby="editorial-lightbox-title" {...dialogProps}>
        {activePhoto && activeIndex !== null && (
          <div className="editorial-lightbox__inner">
            <div className="editorial-lightbox__bar">
              <h2 id="editorial-lightbox-title">{activePhoto.label} <span>/ Arsip {activePhoto.archive}</span></h2>
              <button type="button" onClick={closePhoto} aria-label="Tutup foto"><X size={24} aria-hidden="true" /></button>
            </div>
            <img src={activePhoto.image} width={activePhoto.width} height={activePhoto.height} alt={activePhoto.alt} />
            <div className="editorial-lightbox__bar">
              <span role="status" aria-atomic="true">{activeIndex + 1} / {photos.length}</span>
              <div>
                <button type="button" onClick={() => movePhoto(-1)} aria-label="Foto sebelumnya"><ArrowLeft size={22} aria-hidden="true" /></button>
                <button type="button" onClick={() => movePhoto(1)} aria-label="Foto berikutnya"><ArrowRight size={22} aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
