import { useEffect, useRef, useState } from 'react'
import { PROJECT_PHOTOS, projectPhotoSrcSet } from '../data/projectGallery'

const WORK_STEPS = [
  { archive: '094', title: 'Diukur', text: 'Tinggi lapisan dicek dari tepi jalan sebelum aspal dihampar.', alt: 'Meteran dipasang di tepi jalan untuk mengukur tinggi lapisan.', position: '30% 20%' },
  { archive: '088', title: 'Dihampar', text: 'Aspal hotmix diturunkan bertahap, lalu disebar ke badan jalan.', alt: 'Pekerja menyebar aspal hotmix dari tumpukan di badan jalan.', position: '50% 42%' },
  { archive: '035', title: 'Diratakan', text: 'Permukaan dirapikan dengan alat perata sampai ke tepinya.', alt: 'Pekerja meratakan permukaan aspal dengan alat perata.', position: '45% 50%' },
  { archive: '142', title: 'Dipadatkan', text: 'Alat pemadat melintas di atas aspal yang sudah rata.', alt: 'Alat pemadat di atas permukaan aspal.', position: '72% 20%' },
  { archive: '044', title: 'Selesai', text: 'Jalan bersih, rata, dan tepinya terlihat jelas.', alt: 'Jalan aspal lurus di antara deretan pohon.', position: '50% 50%' },
].flatMap(step => {
  const photo = PROJECT_PHOTOS.find(item => item.id === 'arsip-' + step.archive)
  return photo ? [{ ...step, photo }] : []
})

const stageSizes = '(max-width: 950px) 100vw, (max-width: 1600px) 60vw, 930px'

export function WorkSequence() {
  const [active, setActive] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    const list = listRef.current
    if (!stage || !list) return
    const steps = [...list.children] as HTMLElement[]
    let frame = 0

    const update = () => {
      frame = 0
      const stageBox = stage.getBoundingClientRect()
      const listBox = list.getBoundingClientRect()
      // Side by side: read at the middle of the photo. Stacked: read just below it.
      const stacked = listBox.left < stageBox.right
      const line = stacked
        ? stageBox.bottom + (window.innerHeight - stageBox.bottom) * 0.45
        : stageBox.top + stageBox.height / 2
      let next = 0
      steps.forEach((step, index) => {
        const box = step.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, (line - box.top) / box.height))
        step.style.setProperty('--laid', progress.toFixed(3))
        if (line >= box.top) next = index
      })
      setActive(next)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <section id="tentang" tabIndex={-1} className="work-sequence" aria-labelledby="work-sequence-title">
      <noscript><style>{'.work-sequence__stage{display:none!important}.work-sequence__body{display:block!important}'}</style></noscript>
      <div className="minimal-container minimal-container--wide">
        <div className="work-sequence__intro">
          <h2 id="work-sequence-title" data-motion="title">Dari pengukuran<br /><em>sampai aspal padat.</em></h2>
          <p data-motion="copy">Kami mulai dengan memahami kondisi jalan dan lahan, beban kendaraan, serta aliran air. Setelah itu, kami bahas cara pengerjaan yang sesuai dengan kebutuhan Anda.</p>
        </div>
        <div className="work-sequence__body">
          <div className="work-sequence__stage" ref={stageRef}>
            {WORK_STEPS.map((step, index) => (
              <img key={step.archive} className={index <= active ? 'is-laid' : undefined}
                src={step.photo.image} srcSet={projectPhotoSrcSet(step.photo)} sizes={stageSizes}
                width={step.photo.width} height={step.photo.height}
                alt={step.alt} aria-hidden={index !== active}
                loading="lazy" decoding="async" style={{ objectPosition: step.position }} />
            ))}
          </div>
          <ol className="work-sequence__steps" ref={listRef}>
            {WORK_STEPS.map((step, index) => (
              <li key={step.archive} className={index === active ? 'is-active' : undefined}
                aria-current={index === active ? 'step' : undefined}>
                <span className="work-sequence__mark" aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <noscript><img src={step.photo.image} width={step.photo.width} height={step.photo.height} alt={step.alt} /></noscript>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
