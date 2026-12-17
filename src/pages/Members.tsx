import FadeIn from '../components/FadeIn'
import SectionDivider from '../components/SectionDivider'
import usePageMeta from '../hooks/usePageMeta'

export default function Members() {
  usePageMeta({
    title: "Members | Gentlemen's Club Philippopolis",
    description: 'Members notice for Gentlemen\'s Club Philippopolis.',
    path: '/members',
    robots: 'noindex, nofollow',
  })

  return (
    <>
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-20 bg-brand-900 cigar-wrapper overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/club-together-new.jpg')] bg-cover bg-center opacity-[0.12]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-gold-500 text-sm tracking-[0.3em] uppercase mb-4">Members</p>
          </FadeIn>
          <FadeIn delay={150}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-light leading-tight max-w-3xl mx-auto">
              Gentlemen&apos;s Club Philippopolis
            </h1>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 tobacco-leaf">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <div className="mb-10 p-4 border border-gold-500/40 bg-brand-50/70">
              <p className="text-sm text-brand-700">
                <span className="font-medium tracking-wider uppercase text-brand-900">Published:</span>{' '}
                <time dateTime="2026-11-05T13:52:00+02:00">05 November 2026, 13:52 (UTC+2 / EET)</time>
              </p>
            </div>
          </FadeIn>

          <FadeIn>
            <SectionDivider className="mb-12" />
          </FadeIn>

          <FadeIn>
            <article className="space-y-6 text-brand-700 leading-relaxed">
              <header className="text-center space-y-2">
                <h2 className="font-serif text-2xl md:text-3xl text-brand-900">ПОКАНА ЗА СВИКВАНЕ НА ОБЩО СЪБРАНИЕ НА СДРУЖЕНИЕ</h2>
                <p className="font-serif text-xl text-brand-900">GENTLEMEN’S CLUB PHILIPPOPOLIS</p>
              </header>

              <p>
                Управителният съвет на сдружение Gentlemen’s Club Philippopolis на основание чл.26 от ЗЮЛНЦ свиква ОБЩО СЪБРАНИЕ на сдружение Gentlemen’s Club Philippopolis, което ще се проведе на 05.12.2026 година, от 13:00 часа, в гр. Пловдив, на адрес бул. Асеновградско Шосе 2, Заведение „Best Cigars“ при следния ДНЕВЕН РЕД:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Приемане на отчет за дейността на сдружението за 2026 година</li>
                <li>Приемане на доклад за приходи и разходи на сдружението за 2026 година (актуален към деня на събранието)</li>
                <li>Приемане на план-сметка за 2027 г.</li>
                <li>Приемане на план за дейността през 2027 г.</li>
                <li>Гласуване за създаване на софийски филиал на сдружението</li>
                <li>Гласуване по предложение за наемане на помещение за нуждите и целите на сдружението</li>
                <li>Предложения и препоръки във връзка с дейността и политиките на сдружението</li>
                <li>Други</li>
              </ol>

              <p>
                Канят се всички членове на сдружението както и упълномощени техни представители да вземат участие в събранието.
              </p>
              <p>
                При липса на кворум на основание чл.27 от ЗЮЛНЦ събранието ще се проведе от 14:00 часа на същата дата, същото място и при обявения тук дневен ред.
              </p>

              <div className="pt-6 mt-8 border-t border-brand-200">
                <p>Председател на УС на Gentlemen’s Club Philippopolis: ______________________________</p>
              </div>
            </article>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="mt-12 p-4 border border-brand-200 bg-cream/60 text-sm text-brand-600">
              <p>
                <span className="font-medium text-brand-900">Publication record:</span> This notice was published on{' '}
                <time dateTime="2026-11-05T13:52:00+02:00">05 November 2026, 13:52 (UTC+2 / EET)</time>.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
