import React, { Suspense, lazy, useRef } from 'react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import GlobeStaticFallback from './GlobeStaticFallback';

const SriLankaGlobe = lazy(() => import('./SriLankaGlobe'));

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 22 });
  const globeRef = useRef(null);
  const isGlobeInView = useInView(globeRef, { margin: '120px' });
  const hasLoadedGlobe = useInView(globeRef, {
    margin: '120px',
    once: true,
  });
  const whatsappUrl =
    'https://wa.me/94779036129?text=Hello%20HALO%20LANKA%20TOURS%2C%20I%20would%20like%20to%20plan%20my%20Sri%20Lankan%20journey.';

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 18);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 14);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleExploreClick = (event) => {
    event.preventDefault();
    const target = document.querySelector('#destinations');
    if (target) {
      const elementPosition = target.getBoundingClientRect().top;
      window.scrollTo({
        top: elementPosition + window.pageYOffset - 84,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      className="relative min-h-[calc(100svh-5rem)] overflow-hidden bg-[#07111F] px-4 pb-8 pt-28 text-white sm:px-6 lg:px-8"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_48%,rgba(36,123,180,0.2),transparent_38%),radial-gradient(ellipse_at_8%_84%,rgba(212,168,100,0.09),transparent_30%)]" />
      <motion.div
        className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl"
        style={{ x: smoothX, y: smoothY }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-9rem)] max-w-[1600px] grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-4">
        <div className="relative z-10 mx-auto w-full max-w-2xl lg:mx-0">
          <motion.div
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-100 sm:text-sm"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }}
          >
            <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <span>Your journey starts here</span>
          </motion.div>

          <motion.h1
            className="mt-7 max-w-[12ch] text-[clamp(3.25rem,7vw,6.6rem)] font-semibold leading-[0.95] tracking-[-0.06em]"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.08, ease: 'easeOut' }}
          >
            Discover
            <span className="mt-1 block text-[#E8C486]">Sri Lanka</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.18, ease: 'easeOut' }}
          >
            Ancient wonders, emerald tea country, and sunlit shores. Find your
            way to the Pearl of the Indian Ocean.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.27, ease: 'easeOut' }}
          >
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E8C486] px-6 py-3.5 text-sm font-bold text-[#13212A] shadow-lg shadow-amber-950/20 transition-colors hover:bg-[#F0D39F] focus:outline-none focus:ring-2 focus:ring-[#E8C486] focus:ring-offset-2 focus:ring-offset-[#07111F]"
              whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 350, damping: 24 }}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Plan Your Trip
            </motion.a>
            <motion.a
              href="#destinations"
              onClick={handleExploreClick}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/70"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 350, damping: 24 }}
            >
              Explore destinations
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-5 text-sm"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.38, ease: 'easeOut' }}
          >
            <div>
              <p className="font-semibold tracking-wide text-white">7° 52′ N · 80° 46′ E</p>
              <p className="mt-1 text-xs text-slate-400">Sri Lanka</p>
            </div>
            <div className="h-8 w-px bg-white/15" aria-hidden="true" />
            <p className="max-w-[13rem] text-xs leading-relaxed text-slate-400">
              A small island with a world of experiences.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[760px]"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : 0.12, ease: 'easeOut' }}
        >
          <div className="pointer-events-none absolute inset-[12%] rounded-full bg-sky-400/10 blur-3xl" />
          <div
            ref={globeRef}
            className="relative h-[min(68vh,620px)] min-h-[340px] w-full sm:min-h-[440px] lg:min-h-[560px]"
          >
            {hasLoadedGlobe ? (
              <Suspense fallback={<GlobeStaticFallback loading />}>
                <SriLankaGlobe isVisible={isGlobeInView} />
              </Suspense>
            ) : (
              <GlobeStaticFallback loading />
            )}
          </div>

          <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-slate-950/45 px-4 py-2 text-[0.68rem] font-medium tracking-wide text-slate-300 backdrop-blur-md sm:bottom-4 sm:text-xs">
            Drag to rotate <span className="mx-1.5 text-sky-300">·</span> Scroll to zoom
          </div>
        </motion.div>
      </div>
    </section>
  );
}
