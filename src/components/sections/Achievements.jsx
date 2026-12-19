import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/I18nProvider';
import { FaRocket, FaLaptopCode, FaGoogle, FaAws, FaArrowRight, FaTrophy } from 'react-icons/fa';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: 'easeOut', delay },
});

export default function Achievements() {
  const { language } = useI18n();
  const isEs = language === 'es';

  const featured = {
    Icon: FaTrophy,
    kind: isEs ? 'Investigación Publicada' : 'Published Research',
    title: isEs ? 'Artículo en Revista TeCEO' : 'TeCEO Journal Publication',
    date: '2024',
    desc: isEs
      ? 'Segmentación de movimiento en video mediante algoritmos de clustering (DBSCAN y K-Means). Presentado en el Verano de la Ciencia UAQ 2024 — doi:10.56913/teceo.6.12.119-128.'
      : 'Video motion segmentation using DBSCAN and K-Means clustering. Presented at UAQ Science Summer 2024 — doi:10.56913/teceo.6.12.119-128.',
  };

  const items = [
    { Icon: FaLaptopCode, kind: 'Hackathon', title: 'Hackathon Troyano 2026 — IRIS', date: '2026' },
    { Icon: FaRocket, kind: isEs ? 'Hackathon Global' : 'Global Hackathon', title: 'NASA Space Apps Challenge', date: '2025' },
    { Icon: FaLaptopCode, kind: 'Hackathon', title: 'Hackathon FIF UAQ', date: '2025' },
  ];

  return (
    <section className="relative py-16 bg-primary-dark overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-accent/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section header */}
        <motion.div className="flex items-center gap-4 mb-4" {...fadeUp(0)}>
          <div className="h-2 w-20 rounded-full bg-accent" />
          <span className="inline-block rounded-full border-2 border-accent px-4 py-1 text-xs font-bold uppercase tracking-[0.3em] text-accent">
            {isEs ? 'Comunidad & Hackathons' : 'Community & Hackathons'}
          </span>
        </motion.div>
        <motion.h2
          className="text-4xl font-black uppercase tracking-tight text-foreground md:text-5xl mb-10"
          {...fadeUp(0.08)}
        >
          {isEs ? 'Logros & Eventos' : 'Achievements & Events'}
        </motion.h2>

        {/* Featured: NASA Space Apps */}
        <motion.article
          {...fadeUp(0.1)}
          className="group relative flex flex-col md:flex-row md:items-center gap-8 md:gap-12 rounded-3xl border border-black/10 bg-primary/60 backdrop-blur-sm p-8 md:p-10 overflow-hidden transition-all duration-300 hover:border-accent/50 hover:shadow-clean-lg"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-4 mb-5">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 border border-accent/25 text-accent transition-transform duration-300 group-hover:scale-110">
                <featured.Icon size={20} />
              </span>
              <p className="text-[11px] font-black uppercase tracking-[0.25em] text-accent">
                {featured.kind}
              </p>
              <span className="ml-auto rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent">
                {featured.date}
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-foreground leading-tight mb-3 group-hover:text-accent transition-colors">
              {featured.title}
            </h3>
            <p className="text-base md:text-lg text-foreground/75 leading-relaxed max-w-xl">
              {featured.desc}
            </p>
          </div>

          <div className="shrink-0 flex md:flex-col items-center md:items-end gap-3 md:gap-1 md:border-l md:border-black/10 md:pl-10 border-t md:border-t-0 border-black/10 pt-6 md:pt-0">
            <FaTrophy className="text-accent" size={22} />
            <span className="text-5xl md:text-6xl font-black text-accent leading-none tracking-tight">
              TeCEO
            </span>
            <span className="text-sm font-semibold text-muted">
              {isEs ? 'Verano de la Ciencia UAQ' : 'UAQ Science Summer'}
            </span>
          </div>
        </motion.article>

        {/* Compact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
          {items.map(({ Icon, kind, title, date }, i) => (
            <motion.article
              key={title}
              {...fadeUp(0.16 + i * 0.08)}
              className="group relative rounded-3xl border border-black/10 bg-primary/60 backdrop-blur-sm p-6 overflow-hidden transition-all duration-300 hover:border-accent/50 hover:shadow-clean-lg hover:-translate-y-1"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 border border-accent/25 text-accent transition-transform duration-300 group-hover:scale-110">
                  <Icon size={18} />
                </span>
                <span className="rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent">
                  {date}
                </span>
              </div>

              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-1">
                {kind}
              </p>
              <h3 className="text-lg font-black text-foreground leading-snug group-hover:text-accent transition-colors">
                {title}
              </h3>
            </motion.article>
          ))}
        </div>

        <motion.div className="mt-10 flex justify-center" {...fadeUp(0.4)}>
          <Link
            to="/recorrido"
            className="inline-flex items-center gap-2 text-accent font-bold hover:underline"
          >
            {isEs ? 'Ver recorrido completo' : 'See full journey'} <FaArrowRight size={12} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
