import Navigation from '@/components/Navigation';
import FlightJourney from '@/components/FlightJourney';

const programme = [
  ['Destination showcases', 'A closer look at places, routes, and travel ideas'],
  ['Industry conversations', 'Practical exchanges for people shaping tourism'],
  ['Cultural experiences', 'Live moments that bring each destination to life'],
];

export default function Home() {
  return (
    <main id="top">
      <Navigation />
      <FlightJourney />

      <section id="experiences" className="relative bg-[#081d34] py-24 sm:py-32">
        <div className="site-container grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow mb-5">The exhibition experience</p>
            <h2 className="section-title mb-7">Travel meets trade, culture, and conversation.</h2>
            <p className="max-w-xl text-lg leading-8 text-slate-300">
              Eitex Expo is designed as a meeting point for discovering places and building the relationships that move tourism forward.
            </p>
          </div>

          <div className="border-l border-[#dfbd65]/35 pl-7 sm:pl-12">
            {['Walk through destination stories', 'Meet the people behind the journeys', 'Leave with a clearer next step'].map((item, index) => (
              <div key={item} className="experience-row relative border-b border-white/10 py-9 first:pt-0">
                <span className="experience-dot" aria-hidden="true" />
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#dfbd65]">
                  Experience {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="text-2xl font-medium text-white sm:text-3xl">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="programme" className="relative overflow-hidden bg-[#050f1d] py-24 sm:py-32">
        <div className="programme-grid" aria-hidden="true" />
        <div className="site-container relative z-10">
          <div className="mb-14 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-5">Programme preview</p>
              <h2 className="section-title max-w-3xl">A day shaped around discovery.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-400">
              Event dates and session details will be added when the final programme is announced.
            </p>
          </div>

          <div className="border-t border-white/15">
            {programme.map(([title, copy]) => (
              <article key={title} className="grid gap-3 border-b border-white/15 py-8 sm:grid-cols-[0.8fr_1.2fr] sm:items-center">
                <h3 className="text-xl font-semibold text-white sm:text-2xl">{title}</h3>
                <p className="leading-7 text-slate-300">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="relative overflow-hidden bg-[#0a2340] py-24 sm:py-32">
        <div className="visit-orbit" aria-hidden="true" />
        <div className="site-container relative z-10 text-center">
          <p className="eyebrow mb-5">Plan your visit</p>
          <h2 className="mx-auto max-w-4xl font-serif text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Your invitation to explore is coming soon.
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Visitor information, registration details, and the complete programme will appear here as they are confirmed.
          </p>
          <a href="#top" className="button-primary mt-10">
            Return to the beginning
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#030b15] py-8">
        <div className="site-container flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© Eitex Expo. Tourism exhibition concept.</p>
          <p>Destinations in motion.</p>
        </div>
      </footer>
    </main>
  );
}
