import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SectionDivider from '../components/SectionDivider'
import FadeIn from '../components/FadeIn'
import usePageMeta from '../hooks/usePageMeta'
import { useLang } from '../i18n/LanguageContext'
import { upcomingEvents, pastEvents } from '../data/events'

function Countdown({ to }: { to: string }) {
  const { t } = useLang()
  const [remaining, setRemaining] = useState(() => {
    const diff = new Date(to).getTime() - Date.now()
    return diff > 0 ? diff : 0
  })

  useEffect(() => {
    if (remaining <= 0) return
    const timer = setInterval(() => {
      const diff = new Date(to).getTime() - Date.now()
      setRemaining(diff > 0 ? diff : 0)
    }, 1000)
    return () => clearInterval(timer)
  }, [to])

  if (remaining <= 0) return null

  const days = Math.floor(remaining / (1000 * 60 * 60 * 24))
  const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((remaining / (1000 * 60)) % 60)
  const seconds = Math.floor((remaining / 1000) % 60)

  const units = [
    { value: days, label: t('countdown.days') },
    { value: hours, label: t('countdown.hours') },
    { value: minutes, label: t('countdown.min') },
    { value: seconds, label: t('countdown.sec') },
  ]

  return (
    <div className="flex gap-3 md:gap-4 mt-6">
      {units.map(({ value, label }) => (
        <div key={label} className="flex flex-col items-center">
          <span className="font-display text-2xl md:text-3xl text-gold-500 tabular-nums leading-none">
            {String(value).padStart(2, '0')}
          </span>
          <span className="text-brand-400 text-[10px] tracking-widest uppercase mt-1">{label}</span>
        </div>
      ))}
    </div>
  )
}

export default function Events() {
  const { t } = useLang()
  usePageMeta({ title: t('seo.events.title'), description: t('seo.events.desc'), path: '/events' })
  const [activeFilter, setActiveFilter] = useState('events.filter.all')
  const filters = ['events.filter.all', 'events.filter.members', 'events.filter.invitation', 'events.filter.guests']
  const filteredUpcoming = activeFilter === 'events.filter.all' ? upcomingEvents : upcomingEvents.filter(e => t(e.typeKey) === t(activeFilter))
  const filteredPast = activeFilter === 'events.filter.all' ? pastEvents : pastEvents.filter(e => t(e.typeKey) === t(activeFilter))

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-20 bg-brand-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('/images/shb-8024-1200.jpg')] bg-cover bg-center opacity-[0.12]" />
        </div>
        <div className="absolute inset-0 bg-brand-900/60" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-4">{t('events.hero.label')}</p>
          </FadeIn>
          <FadeIn delay={150}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-light leading-tight max-w-3xl mx-auto">
              {t('events.hero.title')}
            </h1>
          </FadeIn>
          <FadeIn delay={300}>
            <p className="mt-6 text-brand-300 text-lg max-w-xl mx-auto font-light italic">
              {t('events.hero.quote')}<br />
              <span className="text-brand-400 text-sm not-italic tracking-wider">{t('events.hero.quoteAttr')}</span>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Event Type Filter */}
      <section className="py-8 px-6 border-b border-brand-200">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="text-brand-500 text-xs tracking-[0.2em] uppercase shrink-0">{t('events.filter.label')}</span>
            <div className="flex flex-wrap gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-1.5 text-xs tracking-wider uppercase border transition-colors duration-200 ${
                    activeFilter === filter
                      ? 'bg-brand-900 text-cream border-brand-900'
                      : 'bg-transparent text-brand-600 border-brand-300 hover:border-brand-900 hover:text-brand-900'
                  }`}
                >
                  {t(filter)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Info */}
      <section className="py-8 px-6 bg-brand-50 border-b border-brand-200">
        <div className="mx-auto max-w-5xl">
          <p className="text-brand-600 leading-relaxed">
            {t('events.info').split(/<link>|<\/link>/).map((part, i) =>
              i % 2 === 0 ? part : <Link key={i} to="/heritage" className="text-gold-500 hover:text-gold-600 underline underline-offset-2 transition-colors">{part}</Link>
            )}
          </p>
        </div>
      </section>

      {filteredUpcoming.length > 0 && (
      <section className="pt-24 md:pt-32 pb-8 md:pb-12 px-6 tobacco-leaf">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <div className="mb-16">
              <p className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-4">{t('events.upcoming.label')}</p>
              <h2 className="font-serif text-3xl md:text-4xl text-brand-900 font-light">
                {t('events.upcoming.title')}
              </h2>
            </div>
          </FadeIn>
          <div className="space-y-8">
            {filteredUpcoming.map((event, index) => (
              <FadeIn key={index} delay={index * 100}>
                {event.highlighted ? (
                  <div className="relative overflow-hidden border-2 border-gold-500/40 bg-brand-900">
                    {event.image && (
                      <div className="absolute inset-0">
                        <img src={event.image} alt={t(event.titleKey)} className="w-full h-full object-cover opacity-50" />
                        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/80 to-brand-900/60" />
                      </div>
                    )}
                    <div className="relative p-8 md:p-10">
                      <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
                        <div className="md:w-40 shrink-0">
                          <span className="text-gold-500 text-sm tracking-wider uppercase">{t(event.dateKey)}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-display text-2xl md:text-3xl text-cream mb-3 gold-shimmer">{t(event.titleKey)}</h3>
                          <p className="text-brand-300 leading-relaxed">{t(event.descKey)}</p>
                          {event.countdownTo && <Countdown to={event.countdownTo} />}
                        </div>
                        <div className="md:w-32 shrink-0">
                          <span className="inline-block px-3 py-1 text-xs tracking-wider uppercase border border-gold-500/50 text-gold-500">
                            {t(event.typeKey)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="group p-8 border border-brand-200 hover:border-gold-500/50 transition-colors duration-300">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                      <div className="md:w-40 shrink-0">
                        <span className="text-gold-500 text-sm tracking-wider uppercase">{t(event.dateKey)}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif text-2xl text-brand-900 mb-2">{t(event.titleKey)}</h3>
                        <p className="text-brand-600 leading-relaxed">{t(event.descKey)}</p>
                      </div>
                      <div className="md:w-32 shrink-0">
                        <span className="inline-block px-3 py-1 text-xs tracking-wider uppercase border border-brand-300 text-brand-600">
                          {t(event.typeKey)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Past Events */}
      <section className="pt-8 md:pt-12 pb-24 md:pb-32 px-6 bg-brand-50 tobacco-leaf-warm">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <SectionDivider className="mb-16" />
          </FadeIn>
          <FadeIn>
            <div className="mb-16">
              <p className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-4">{t('events.past.label')}</p>
              <h2 className="font-serif text-3xl md:text-4xl text-brand-900 font-light">
                {t('events.past.title')}
              </h2>
            </div>
          </FadeIn>
          <div className="space-y-8">
            {filteredPast.map((event, index) => (
              <FadeIn key={index} delay={index * 100}>
                {event.image ? (
                  <div className="bg-cream border border-brand-200 overflow-hidden">
                    <div className="relative h-48 md:h-64 overflow-hidden">
                      <img
                        src={event.image}
                        srcSet={event.imageSrcSet === false ? undefined : `${event.image.replace(/\.jpg$/, '-800.jpg')} 800w, ${event.image} 1600w`}
                        sizes="(min-width: 1024px) 1024px, 100vw"
                        alt={t(event.titleKey)}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => { e.currentTarget.removeAttribute('srcset'); if (event.image) e.currentTarget.src = event.image }}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-900/85 via-brand-900/20 to-transparent" />
                      <div className="absolute bottom-4 left-6 md:left-8 flex flex-col gap-1">
                        <span className="text-gold-500 text-sm tracking-wider uppercase">
                          {t(event.dateKey)}
                        </span>
                        {event.disclaimerKey && (
                          <span className="text-cream/60 text-[11px] tracking-[0.15em] uppercase">
                            {t(event.disclaimerKey)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                        <div className="flex-1">
                          <h3 className="font-serif text-2xl text-brand-900 mb-2">{t(event.titleKey)}</h3>
                          {event.subtitleKey && (
                            <p className="text-brand-500 text-sm tracking-wider mb-2">{t(event.subtitleKey)}</p>
                          )}
                          <p className="text-brand-600 leading-relaxed">{t(event.descKey)}</p>
                        </div>
                        <div className="md:w-32 shrink-0">
                          <span className="inline-block px-3 py-1 text-xs tracking-wider uppercase border border-brand-300 text-brand-600">
                            {t(event.typeKey)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 bg-cream border border-brand-200">
                    <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                      <div className="md:w-40 shrink-0">
                        <span className="text-brand-500 text-sm tracking-wider uppercase">{t(event.dateKey)}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif text-2xl text-brand-900 mb-2">{t(event.titleKey)}</h3>
                        {event.subtitleKey && (
                          <p className="text-brand-500 text-sm tracking-wider mb-2">{t(event.subtitleKey)}</p>
                        )}
                        <p className="text-brand-600 leading-relaxed">{t(event.descKey)}</p>
                      </div>
                      <div className="md:w-32 shrink-0">
                        <span className="inline-block px-3 py-1 text-xs tracking-wider uppercase border border-brand-300 text-brand-600">
                          {t(event.typeKey)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-16 px-6 tobacco-leaf">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <p className="text-brand-500 text-sm leading-relaxed">
              {t('events.note')}
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  )
}