import { useEffect, useState } from 'react'
import FadeIn from '../components/FadeIn'
import usePageMeta from '../hooks/usePageMeta'
import { useLang } from '../i18n/LanguageContext'

export default function Contact() {
  const { t } = useLang()

  usePageMeta({ title: t('seo.contact.title'), description: t('seo.contact.desc'), path: '/contact' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    referral: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [captcha, setCaptcha] = useState<{ question: string; token: string } | null>(null)
  const [captchaAnswer, setCaptchaAnswer] = useState('')

  const loadCaptcha = () => {
    fetch('/api/captcha')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.question && data.token) {
          setCaptcha({ question: data.question, token: data.token })
          setCaptchaAnswer('')
        }
      })
      .catch(() => setCaptcha(null))
  }

  useEffect(() => {
    loadCaptcha()
  }, [])

  const buildMailto = () => {
    const subject = encodeURIComponent(`${formData.subject} - ${formData.name}`)
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        formData.phone ? `Phone: ${formData.phone}` : '',
        formData.referral ? `Referred by: ${formData.referral}` : '',
        '',
        formData.message,
      ]
        .filter(Boolean)
        .join('\n')
    )
    return `mailto:philippopolis2022@gmail.com?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, website, captchaToken: captcha?.token, captchaAnswer }),
      })

      if (res.ok) {
        setStatus('sent')
        return
      }

      const data = await res.json().catch(() => ({}))
      if (data.error === 'captcha_failed') {
        setStatus('error')
        setErrorMessage(t('contact.form.captchaError'))
        loadCaptcha()
        return
      }

      if (res.status === 400) {
        setStatus('error')
        setErrorMessage(t('contact.form.error'))
        return
      }

      setStatus('error')
      setErrorMessage(t('contact.form.errorMail'))
      window.location.href = buildMailto()
    } catch {
      setStatus('error')
      setErrorMessage(t('contact.form.errorMail'))
      window.location.href = buildMailto()
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-20 bg-brand-900 cigar-wrapper overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/contact-hero.jpg')] bg-cover bg-center opacity-[0.12]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-4">{t('contact.hero.label')}</p>
          </FadeIn>
          <FadeIn delay={150}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-light leading-tight max-w-3xl mx-auto">
              {t('contact.hero.title')}
            </h1>
          </FadeIn>
          <FadeIn delay={300}>
            <p className="mt-6 text-brand-300 text-lg max-w-xl mx-auto font-light italic">
              {t('contact.hero.quote')}<br />
              <span className="text-brand-400 text-sm not-italic tracking-wider">{t('contact.hero.quoteAttr')}</span>
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 tobacco-leaf">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <FadeIn direction="left">
              <div>
                <p className="text-brand-600 text-lg leading-relaxed mb-8">
                  {t('contact.intro')}
                </p>

                {status === 'sent' ? (
                  <div className="p-8 border border-gold-500/30 bg-brand-50 text-center">
                    <h3 className="font-serif text-2xl text-brand-900 mb-4">{t('contact.thankyou.title')}</h3>
                    <p className="text-brand-600">
                      {t('contact.thankyou.desc')}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {status === 'error' && errorMessage && (
                      <div className="p-4 border border-red-300 bg-red-50 text-sm text-red-800">
                        {errorMessage}
                      </div>
                    )}

                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        type="text"
                        id="website"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div>
                      <label htmlFor="name" className="block text-sm text-brand-600 mb-2 tracking-wider uppercase">
                        {t('contact.form.name')} <span className="text-gold-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full px-4 py-3 border border-brand-200 bg-cream text-brand-900 focus:outline-none focus:border-gold-500 transition-colors"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm text-brand-600 mb-2 tracking-wider uppercase">
                        {t('contact.form.email')} <span className="text-gold-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full px-4 py-3 border border-brand-200 bg-cream text-brand-900 focus:outline-none focus:border-gold-500 transition-colors"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm text-brand-600 mb-2 tracking-wider uppercase">
                        {t('contact.form.phone')}
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-3 border border-brand-200 bg-cream text-brand-900 focus:outline-none focus:border-gold-500 transition-colors"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>

                    <div>
                      <label htmlFor="referral" className="block text-sm text-brand-600 mb-2 tracking-wider uppercase">
                        {t('contact.form.referral')}
                      </label>
                      <input
                        type="text"
                        id="referral"
                        placeholder={t('contact.form.referralPlaceholder')}
                        className="w-full px-4 py-3 border border-brand-200 bg-cream text-brand-900 focus:outline-none focus:border-gold-500 transition-colors placeholder:text-brand-400"
                        value={formData.referral}
                        onChange={(e) => setFormData({ ...formData, referral: e.target.value })}
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm text-brand-600 mb-2 tracking-wider uppercase">
                        {t('contact.form.subject')} <span className="text-gold-500">*</span>
                      </label>
                      <select
                        id="subject"
                        required
                        className="w-full px-4 py-3 pr-10 border border-brand-200 bg-cream text-brand-900 focus:outline-none focus:border-gold-500 transition-colors appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239a8a76%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:16px] bg-[right_12px_center] bg-no-repeat"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      >
                        <option value="" disabled>{t('contact.form.subjectPlaceholder')}</option>
                        <option value={t('contact.form.subjectMembership')}>{t('contact.form.subjectMembership')}</option>
                        <option value={t('contact.form.subjectPartnership')}>{t('contact.form.subjectPartnership')}</option>
                        <option value={t('contact.form.subjectOther')}>{t('contact.form.subjectOther')}</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm text-brand-600 mb-2 tracking-wider uppercase">
                        {t('contact.form.message')} <span className="text-gold-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        required
                        className="w-full px-4 py-3 border border-brand-200 bg-cream text-brand-900 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    <div>
                      <label htmlFor="captchaAnswer" className="block text-sm text-brand-600 mb-2 tracking-wider uppercase">
                        {t('contact.form.captchaLabel')}
                      </label>
                      <div className="flex items-stretch gap-3">
                        <span className="flex items-center px-4 border border-brand-200 bg-brand-100 font-mono text-lg text-brand-900 select-none">
                          {captcha ? `${captcha.question} = ?` : '…'}
                        </span>
                        <input
                          type="text"
                          id="captchaAnswer"
                          inputMode="numeric"
                          autoComplete="off"
                          required
                          placeholder={t('contact.form.captchaAnswer')}
                          className="flex-1 px-4 py-3 border border-brand-200 bg-cream text-brand-900 focus:outline-none focus:border-gold-500 transition-colors"
                          value={captchaAnswer}
                          onChange={(e) => setCaptchaAnswer(e.target.value)}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'sending' || !captcha}
                      className="w-full px-8 py-3.5 bg-brand-900 text-cream text-sm tracking-widest uppercase font-medium hover:bg-brand-800 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"                    >
                      {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                    </button>

                    <p className="text-brand-500 text-xs text-center">
                      {t('contact.form.privacy')}
                    </p>
                  </form>
                )}
              </div>
            </FadeIn>

            {/* Details */}
            <FadeIn direction="right">
              <div className="lg:pl-8">
                <div className="sticky top-32 space-y-12">
                  <div>
                    <h3 className="font-serif text-2xl text-brand-900 mb-4">{t('contact.details.meetings')}</h3>
                    <p className="text-brand-600">{t('contact.details.meetingsDay')}</p>
                    <p className="text-brand-600 mt-2">{t('contact.details.meetingsLocation')}</p>
                    <p className="text-brand-600 mt-2">{t('contact.details.meetingsNote')}</p>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-brand-900 mb-4">{t('contact.details.time')}</h3>
                    <p className="text-brand-600">{t('contact.details.timeDesc')}</p>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-brand-900 mb-4">{t('contact.details.membersOnly')}</h3>
                    <p className="text-brand-600 leading-relaxed">
                      {t('contact.details.membersOnlyDesc')}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-brand-900 mb-4">Phone</h3>
                    <a href="tel:+35888262780" className="text-brand-600 hover:text-gold-600 transition-colors">+358 88 262 780</a>
                  </div>

                  {t('contact.details.quote') && (
                    <div className="p-6 border border-brand-200">
                      <p className="text-brand-600 text-sm leading-relaxed italic">
                        {t('contact.details.quote')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}