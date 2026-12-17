import { useState, useCallback, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import SectionDivider from '../components/SectionDivider'
import FadeIn from '../components/FadeIn'
import SmokeBackground from '../components/SmokeBackground'
import usePageMeta from '../hooks/usePageMeta'
import { useLang } from '../i18n/LanguageContext'
import { galleryVariant, gallerySrcSet } from '../utils/galleryImage'

interface GalleryItem {
  src: string
  alt: string
  altKey?: string
  span: 'normal' | 'wide' | 'tall'
  objectPos?: string
  isBanner?: boolean
  bannerTitle?: string
  bannerSubtitle?: string
  bannerTag?: string
  bannerDesc?: string
}

const photos2025: GalleryItem[] = [
  { src: '/images/drive/GC_0043.jpg', alt: 'The club interior', altKey: 'gallery.alt.0', span: 'tall' },
  { src: '/images/drive/GC_0064.jpg', alt: 'Evening setting', altKey: 'gallery.alt.1', span: 'normal' },
  { src: '/images/drive/GC_0071.jpg', alt: 'The bar', altKey: 'gallery.alt.2', span: 'normal' },
  { src: '/images/drive/GC_0119.jpg', alt: 'Cigars on display', altKey: 'gallery.alt.3', span: 'normal' },
  { src: '/images/drive/GC_0110.jpg', alt: 'Evening atmosphere', altKey: 'gallery.alt.4', span: 'wide' },
  { src: '/images/drive/GC_0128.jpg', alt: 'Members gathering', altKey: 'gallery.alt.5', span: 'normal' },
  { src: '/images/drive/GC_0129.jpg', alt: 'The lounge corner', altKey: 'gallery.alt.6', span: 'normal' },
  { src: '/images/drive/GC_0130.jpg', alt: 'Glasses raised', altKey: 'gallery.alt.7', span: 'normal' },
  { src: '/images/drive/GC_0143.jpg', alt: 'The hallway', altKey: 'gallery.alt.8', span: 'normal' },
  { src: '/images/drive/GC_0217.jpg', alt: 'The humidor shelf', altKey: 'gallery.alt.9', span: 'tall' },
  { src: '/images/drive/GC_0278.jpg', alt: 'Evening ritual', altKey: 'gallery.alt.10', span: 'wide' },
  { src: '/images/drive/GC_0186.jpg', alt: 'The lounge', altKey: 'gallery.alt.11', span: 'normal' },
  { src: '/images/drive/GC_0213.jpg', alt: 'Amber light', altKey: 'gallery.alt.12', span: 'normal' },
  { src: '/images/drive/GC_0230.jpg', alt: 'Fine spirits', altKey: 'gallery.alt.13', span: 'normal' },
  { src: '/images/drive/GC_0318.jpg', alt: 'Cigar selection', altKey: 'gallery.alt.14', span: 'tall' },
  { src: '/images/drive/GC_0269.jpg', alt: 'The humidor', altKey: 'gallery.alt.15', span: 'normal' },
  { src: '/images/drive/GC_0396.jpg', alt: 'The salon', altKey: 'gallery.alt.16', span: 'wide' },
  { src: '/images/drive/GC_0273.jpg', alt: 'Smoke and shadow', altKey: 'gallery.alt.17', span: 'normal' },
  { src: '/images/drive/GC_0413.jpg', alt: 'By the window', altKey: 'gallery.alt.18', span: 'tall' },
  { src: '/images/drive/GC_0299.jpg', alt: 'The ashtray', altKey: 'gallery.alt.19', span: 'normal' },
  { src: '/images/drive/GC_0322.jpg', alt: 'The library', altKey: 'gallery.alt.20', span: 'normal' },
  { src: '/images/drive/GC_0362.jpg', alt: 'Cigar ritual', altKey: 'gallery.alt.21', span: 'normal' },
  { src: '/images/drive/GC_0551.jpg', alt: 'The balcony', altKey: 'gallery.alt.22', span: 'wide', objectPos: 'center top' },
  { src: '/images/drive/GC_0379.jpg', alt: 'Quiet corner', altKey: 'gallery.alt.23', span: 'normal' },
  { src: '/images/drive/GC_0528.jpg', alt: 'Arriving in style', altKey: 'gallery.alt.24', span: 'normal' },
  { src: '/images/drive/GC_0592.jpg', alt: 'Conversation & smoke', altKey: 'gallery.alt.25', span: 'tall' },
  { src: '/images/drive/GC_0596.jpg', alt: 'Among friends', altKey: 'gallery.alt.26', span: 'normal' },
  { src: '/images/drive/GC_0597.jpg', alt: 'The toast', altKey: 'gallery.alt.27', span: 'normal' },
  { src: '/images/drive/GC_0665.jpg', alt: 'The cellar', altKey: 'gallery.alt.28', span: 'normal' },
  {
    src: '/images/drive/GC_0700.jpg',
    alt: 'Fly Me to the Moon 2025 Event Highlights',
    altKey: 'gallery.alt.29',
    span: 'wide',
    isBanner: true,
    bannerTitle: 'Fly Me to the Moon 2025 Event Highlights',
    bannerSubtitle: 'Annual Event · 2025',
    bannerTag: 'Event Highlights',
    bannerDesc: 'An extraordinary evening of cigar culture, fine spirits, and live fellowship.',
  },
  { src: '/images/drive/GC_0382.jpg', alt: 'Leather and wood', altKey: 'gallery.alt.30', span: 'normal' },
  { src: '/images/drive/GC_0700.jpg', alt: 'A toast among friends', altKey: 'gallery.alt.31', span: 'wide' },
  { src: '/images/drive/GC_0400.jpg', alt: 'Plovdiv rooftops', altKey: 'gallery.alt.32', span: 'normal' },
  { src: '/images/drive/GC_0406.jpg', alt: 'The ancient theatre', altKey: 'gallery.alt.33', span: 'normal' },
  { src: '/images/drive/GC_0408.jpg', alt: 'The courtyard', altKey: 'gallery.alt.34', span: 'normal' },
  { src: '/images/drive/GC_0743.jpg', alt: 'The bottle collection', altKey: 'gallery.alt.35', span: 'tall' },
  { src: '/images/drive/GC_0411.jpg', alt: 'Evening stroll', altKey: 'gallery.alt.36', span: 'normal' },
  { src: '/images/drive/GC_0423.jpg', alt: 'The fireplace', altKey: 'gallery.alt.37', span: 'normal' },
  { src: '/images/drive/GC_0455.jpg', alt: 'By the fireplace', altKey: 'gallery.alt.38', span: 'normal' },
  { src: '/images/drive/GC_0460.jpg', alt: 'Candlelight', altKey: 'gallery.alt.39', span: 'normal' },
  { src: '/images/drive/GC_0815.jpg', alt: 'Members portrait', altKey: 'gallery.alt.40', span: 'tall' },
  { src: '/images/drive/GC_0466.jpg', alt: 'The doorway', altKey: 'gallery.alt.41', span: 'normal' },
  { src: '/images/drive/GC_0534.jpg', alt: 'The terrace', altKey: 'gallery.alt.42', span: 'normal' },
  { src: '/images/drive/GC_0543.jpg', alt: 'Night air', altKey: 'gallery.alt.43', span: 'normal' },
  { src: '/images/drive/GC_0553.jpg', alt: 'City lights', altKey: 'gallery.alt.44', span: 'normal' },
  { src: '/images/drive/GC_0698.jpg', alt: 'Barrel aged', altKey: 'gallery.alt.45', span: 'normal' },
  { src: '/images/drive/GC_0722.jpg', alt: 'The corner seat', altKey: 'gallery.alt.46', span: 'normal' },
  { src: '/images/drive/GC_0739.jpg', alt: 'Details & craft', altKey: 'gallery.alt.47', span: 'normal' },
  { src: '/images/drive/GC_0741.jpg', alt: 'Old world charm', altKey: 'gallery.alt.48', span: 'normal' },
  { src: '/images/drive/GC_0756.jpg', alt: 'Reflections', altKey: 'gallery.alt.49', span: 'normal' },
  { src: '/images/drive/GC_0770.jpg', alt: 'The study', altKey: 'gallery.alt.50', span: 'normal' },
  { src: '/images/drive/GC_0773.jpg', alt: 'Evening mood', altKey: 'gallery.alt.51', span: 'normal' },
  { src: '/images/drive/GC_0778.jpg', alt: 'The humidor door', altKey: 'gallery.alt.52', span: 'normal' },
  { src: '/images/drive/GC_0780.jpg', alt: 'Selected leaves', altKey: 'gallery.alt.53', span: 'normal' },
  { src: '/images/drive/GC_0819.jpg', alt: 'The veranda', altKey: 'gallery.alt.54', span: 'normal' },
  { src: '/images/drive/GC_0820.jpg', alt: 'Night falls', altKey: 'gallery.alt.55', span: 'normal' },
  { src: '/images/drive/GC_0278.jpg', alt: 'Evening ritual', altKey: 'gallery.alt.56', span: 'wide' },
  { src: '/images/drive/GC_0597.jpg', alt: 'The toast', altKey: 'gallery.alt.57', span: 'normal' },
]

const photos2026: GalleryItem[] = Array.from({ length: 39 }, (_, i) => {
  const n = String(i + 1).padStart(3, '0')
  const spans: Array<GalleryItem['span']> = ['normal', 'normal', 'wide', 'normal', 'tall', 'normal', 'normal', 'wide', 'normal', 'normal', 'tall', 'normal']
  return {
    src: `/images/drive/GC2026_${n}.jpg`,
    alt: `Gentlemen's Club Philippopolis - Once Upon a Time in Philippopolis - Image ${i + 1}`,
    span: spans[i % spans.length],
  }
})

export default function Gallery() {
  const { t } = useLang()

  usePageMeta({ title: t('seo.gallery.title'), description: t('seo.gallery.desc'), path: '/gallery' })
  const [activeYear, setActiveYear] = useState<'2026' | '2025'>('2026')
  const [activeList, setActiveList] = useState<GalleryItem[] | null>(null)
  const [lbIdx, setLbIdx] = useState<number | null>(null)

  const activePhotos = activeYear === '2026' ? photos2026 : photos2025

  const variant = galleryVariant
  const srcSetFor = gallerySrcSet
  const sizesFor = (span: GalleryItem['span']) =>
    span === 'wide' ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'

  const years = ['2026', '2025'] as const

  const selectYear = (year: '2026' | '2025') => {
    if (year === activeYear) return
    setLbIdx(null)
    setActiveList(null)
    setActiveYear(year)
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = years.indexOf(activeYear)
    let next = current
    if (event.key === 'ArrowRight') next = (current + 1) % years.length
    else if (event.key === 'ArrowLeft') next = (current - 1 + years.length) % years.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = years.length - 1
    else return
    event.preventDefault()
    const year = years[next]
    selectYear(year)
    document.getElementById(`gallery-tab-${year}`)?.focus()
  }

  const openLightbox = (list: GalleryItem[], index: number) => {
    setActiveList(list)
    setLbIdx(index)
  }
  const close = useCallback(() => { setLbIdx(null); setActiveList(null) }, [])
  const next = useCallback(() => {
    if (!activeList) return
    setLbIdx((p) => (p !== null ? (p + 1) % activeList.length : null))
  }, [activeList])
  const prev = useCallback(() => {
    if (!activeList) return
    setLbIdx((p) => (p !== null ? (p - 1 + activeList.length) % activeList.length : null))
  }, [activeList])

  const altFor = (photo: GalleryItem) => (photo.altKey ? t(photo.altKey) : photo.alt)

  const getSpanClass = (photo: GalleryItem) => {
    const parts: string[] = []
    if (photo.span === 'wide') parts.push('col-span-2', 'md:col-span-2')
    if (photo.span === 'tall') parts.push('md:row-span-2')
    return parts.join(' ')
  }

  const renderGrid = (photos: GalleryItem[], sectionKey: string) => (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 auto-rows-[160px] md:auto-rows-[240px] grid-flow-dense">
      {photos.map((photo, i) => (
        <FadeIn key={`${sectionKey}-${photo.src}-${i}`} delay={Math.min(i, 12) * 60} className={getSpanClass(photo)}>
          {photo.isBanner ? (
            <div
              onClick={() => openLightbox(photos, i)}
              className="group relative w-full h-full overflow-hidden border-2 border-gold-500/40 bg-brand-900 cursor-pointer flex flex-col justify-between p-6 md:p-8"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={variant(photo.src, 1280)}
                  srcSet={srcSetFor(photo.src)}
                  sizes={sizesFor(photo.span)}
                  alt={altFor(photo)}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/85 to-brand-900/70" />
              </div>
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="text-gold-500 text-xs tracking-[0.25em] uppercase font-medium">{t('gallery.banner.subtitle')}</span>
                <span className="inline-block px-2.5 py-0.5 text-[10px] tracking-wider uppercase border border-gold-500/50 text-gold-500 bg-brand-900/60 backdrop-blur-sm">{t('gallery.banner.tag')}</span>
              </div>
              <div className="relative z-10 mt-auto pt-4">
                <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-cream gold-shimmer font-medium mb-2 leading-tight">{t('gallery.banner.title')}</h3>
                <p className="text-brand-300 text-xs md:text-sm font-light leading-relaxed line-clamp-2">{t('gallery.banner.desc')}</p>
              </div>
            </div>
          ) : (
            <button
              onClick={() => openLightbox(photos, i)}
              className="group relative w-full h-full overflow-hidden border-0 p-0 bg-transparent cursor-pointer"
            >
              <img
                src={variant(photo.src, 640)}
                srcSet={srcSetFor(photo.src)}
                sizes={sizesFor(photo.span)}
                alt={altFor(photo)}
                loading={i < 4 ? 'eager' : 'lazy'}
                fetchPriority={i < 2 ? 'high' : undefined}
                decoding="async"
                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${photo.objectPos ? '' : 'object-[center_30%]'}`}
                style={photo.objectPos ? { objectPosition: photo.objectPos } : undefined}
              />
              <div className="absolute inset-0 bg-brand-900/0 group-hover:bg-brand-900/40 transition-all duration-500 flex items-end">
                <span className="text-cream text-sm tracking-wider opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 p-4 font-light">{altFor(photo)}</span>
              </div>
            </button>
          )}
        </FadeIn>
      ))}
    </div>
  )

  const activePhoto = activeList && lbIdx !== null ? activeList[lbIdx] : null

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-brand-900 overflow-hidden cigar-wrapper">
        <SmokeBackground />
        <div className="absolute inset-0 bg-[url('/images/gallery/gc-0362-640.jpg')] bg-cover bg-center opacity-[0.12] z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-900/30 to-brand-900 z-[2]" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <FadeIn><p className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-4">{t('gallery.hero.label')}</p></FadeIn>
          <FadeIn delay={150}><h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-cream font-light">{t('gallery.hero.title')}</h1></FadeIn>
          <FadeIn delay={300}>
            <p className="mt-6 text-brand-300 text-lg max-w-xl mx-auto font-light italic">
              {t('gallery.hero.desc')}<br />
              <span className="text-brand-400 text-sm not-italic tracking-wider">{t('gallery.hero.quoteAttr')}</span>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Year tabs */}
      <section className="relative py-20 px-6 overflow-hidden tobacco-leaf">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-800/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-brand-700/10 rounded-full blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <FadeIn>
            <div className="mb-10 text-center">
              <p className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-2">Gallery</p>
              <div
                role="tablist"
                aria-label={t('gallery.tab.label')}
                onKeyDown={handleTabKeyDown}
                className="inline-flex flex-wrap justify-center gap-2 md:gap-3"
              >
                {years.map((year) => {
                  const selected = year === activeYear
                  return (
                    <button
                      key={year}
                      id={`gallery-tab-${year}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="gallery-year-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => selectYear(year)}
                      className={`px-6 py-2.5 border tracking-[0.2em] uppercase text-sm transition-colors duration-300 ${
                        selected
                          ? 'border-gold-500 text-gold-500 bg-brand-900'
                          : 'border-brand-300 text-brand-600 hover:border-gold-500 hover:text-gold-500 bg-transparent'
                      }`}
                    >
                      {year}
                    </button>
                  )
                })}
              </div>
            </div>
          </FadeIn>

          <div
            id="gallery-year-panel"
            role="tabpanel"
            aria-labelledby={`gallery-tab-${activeYear}`}
          >
            {renderGrid(activePhotos, activeYear)}
          </div>
        </div>
      </section>

      <div className="px-6 pb-16"><div className="mx-auto max-w-7xl"><FadeIn><SectionDivider /></FadeIn></div></div>

      {activePhoto && lbIdx !== null && activeList && createPortal(
        <div
          className="fixed inset-0 z-[9999] bg-brand-900/95 flex items-center justify-center"
          onClick={close}
          onKeyDown={(e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); }}
          tabIndex={0}
          ref={(el) => el?.focus()}
        >
          <button onClick={close} className="absolute top-4 right-4 w-12 h-12 rounded-full bg-brand-800/80 text-brand-400 hover:text-cream hover:bg-brand-700 flex items-center justify-center z-10 border-0 cursor-pointer">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>

          <button onClick={(e) => { e.stopPropagation(); prev() }} className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-brand-800/80 text-brand-400 hover:text-cream hover:bg-brand-700 flex items-center justify-center z-10 border-0 cursor-pointer">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
          </button>

          <button onClick={(e) => { e.stopPropagation(); next() }} className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-brand-800/80 text-brand-400 hover:text-cream hover:bg-brand-700 flex items-center justify-center z-10 border-0 cursor-pointer">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
          </button>

          <div className="max-w-[90vw] max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img key={`${activePhoto.src}-${lbIdx}`} src={variant(activePhoto.src, 1280)} alt={altFor(activePhoto)} className="max-w-full max-h-[80vh] w-auto h-auto object-contain block" />
            <p className="text-brand-400 text-sm mt-4 tracking-wider font-light">{altFor(activePhoto)}<span className="text-brand-500 ml-3">{lbIdx + 1} / {activeList.length}</span></p>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}