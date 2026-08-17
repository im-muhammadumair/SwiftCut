import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import {
  Scissors,
  Monitor,
  Check,
  Minus,
  ChevronRight,
} from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

function AnimatedSection({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Navigation (Floating pill) ─── */
function Nav() {
  return (
    <div className="pointer-events-none fixed top-[18px] left-0 z-50 w-full">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className="pointer-events-auto mx-auto flex w-[min(1100px,calc(100%-30px))] items-center justify-between rounded-full border border-[#d2e3f1cc] bg-[rgba(255,255,255,0.78)] px-[18px] py-[10px] shadow-[0_10px_40px_rgba(40,90,130,0.08)] backdrop-blur-[22px]"
      >
        <a href="#" className="flex items-center gap-[9px] text-[17px] font-extrabold tracking-[-0.04em]">
          <img src="/logo.png" alt="SwiftCut" className="h-[38px] w-[38px] rounded-[10px] object-cover" />
          SwiftCut
        </a>

        <div className="hidden items-center gap-7 text-[13px] font-semibold text-[#536579] md:flex">
          <a href="#workflow" className="transition-colors duration-200 hover:text-tufts">Workflow</a>
          <a href="#features" className="transition-colors duration-200 hover:text-tufts">Features</a>
          <a href="#formats" className="transition-colors duration-200 hover:text-tufts">Formats</a>
        </div>

        <a
          href="#download"
          className="rounded-full bg-ink px-4 py-[10px] text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-tufts"
        >
          Download
        </a>
      </motion.nav>
    </div>
  );
}

/* ─── Hero ─── */
function Hero() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -40]);

  return (
    <header className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white to-[#fafdff] pt-[170px] pb-[100px]">
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(62,142,222,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(62,142,222,0.035) 1px, transparent 1px)',
          backgroundSize: '70px 70px',
          maskImage: 'linear-gradient(to bottom, black, transparent 80%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 80%)',
        }}
      />
      {/* Radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(119,181,254,0.18),transparent_35%)]" />

      <div className="relative z-10 mx-auto w-[min(1180px,calc(100%-40px))]">
        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="text-center">
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease }}
            className="mx-auto max-w-[950px] font-extrabold leading-[1] tracking-[-0.075em]"
            style={{ fontSize: 'clamp(58px, 9vw, 118px)' }}
          >
            The World's Fastest & User-Friendly<br />
            <span className="text-tufts">Video Trimmer.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease }}
            className="mx-auto mt-8 max-w-[610px] text-[18px] leading-[1.7] text-muted"
          >
            Up to <span className="font-semibold text-ink">100× faster exports</span> than your video editors!
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65, ease }}
            className="mt-[34px] flex items-center justify-center gap-3"
          >
            <a
              href="#download"
              className="inline-flex min-h-[48px] items-center justify-center gap-[9px] rounded-[14px] bg-tufts px-5 text-[14px] font-bold text-white shadow-[0_12px_30px_rgba(62,142,222,0.25)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_18px_40px_rgba(62,142,222,0.32)]"
            >
              Download SwiftCut
              <span>&rarr;</span>
            </a>
            <a
              href="#workflow"
              className="inline-flex min-h-[48px] items-center justify-center gap-[9px] rounded-[14px] border border-line bg-white px-5 text-[14px] font-bold text-ink transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_20px_70px_rgba(62,142,222,0.09)]"
            >
              See how it works
            </a>
          </motion.div>

          {/* Meta */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-[18px] text-[12px] text-[#91a0b0]"
          >
            Local processing &middot; No cloud uploads &middot; Built for speed
          </motion.div>
        </motion.div>

        {/* ── Product Mockup ── */}
        <AnimatedSection className="mt-[90px]" delay={0.3}>
          <ProductMockup />
        </AnimatedSection>
      </div>
    </header>
  );
}

/* ─── Product Mockup (Video Showcase) ─── */
function ProductMockup() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.4 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0.6, 1]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isInView) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [isInView]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.paused ? v.play() : v.pause();
  };

  return (
    <>
      <style>{`
        .video-showcase::-webkit-media-controls {
          display: none !important;
        }
        .video-showcase::-webkit-media-controls-enclosure {
          display: none !important;
        }
        .video-showcase::-webkit-media-controls-panel {
          display: none !important;
        }
        .video-showcase::-moz-media-controls {
          display: none !important;
        }
      `}</style>

      <motion.div
        ref={containerRef}
        style={{ scale, opacity }}
        className="relative mx-auto w-[min(980px,calc(100%-20px))] origin-bottom"
      >
        <motion.div
          whileHover={{ scale: 1.35 }}
          transition={{ duration: 0.5, ease }}
          className="rounded-[16px] border border-[#d2e4f2] bg-[linear-gradient(145deg,#d8eafa,#f7fbff)] p-[4px] shadow-[0_50px_120px_rgba(38,94,135,0.15),0_10px_30px_rgba(38,94,135,0.08)]"
        >
          <div className="overflow-hidden rounded-[14px] border border-[#d8e7f3] bg-black">
            <video
              ref={videoRef}
              className="video-showcase block aspect-video w-full cursor-pointer"
              style={{ objectFit: 'contain' }}
              loop
              muted
              playsInline
              onClick={togglePlay}
            >
              <source src="/video.mp4" type="video/mp4" />
            </video>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}

/* ─── Statement ─── */
function Statement() {
  return (
    <section className="bg-alice py-[180px] text-center max-sm:py-[90px]">
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <AnimatedSection>
          <h2
            className="mx-auto max-w-[1000px] font-extrabold leading-[0.92] tracking-[-0.065em] max-sm:leading-[0.95]"
            style={{ fontSize: 'clamp(48px, 8vw, 100px)' }}
          >
            Your video editor
            <br />
            doesn't need
            <br />
            <span className="text-tufts">500 buttons.</span>
          </h2>
          <p className="mx-auto mt-[30px] max-w-[560px] text-[17px] leading-[1.7] text-muted">
            When all you need is a cut, everything else becomes
            noise. SwiftCut strips the experience back to the
            essentials.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Workflow ─── */
function Workflow() {
  const steps = [
    { num: '01', label: 'Open' },
    { num: '02', label: 'Import' },
    { num: '03', label: 'Trim' },
    { num: '04', label: 'Export' },
  ];

  return (
    <section id="workflow" className="relative py-[140px] max-sm:py-[90px]">
      <style>{`
        @keyframes arrow-slide {
          0% { opacity: 0; transform: translateX(-8px); }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { opacity: 0; transform: translateX(12px); }
        }
        .animate-arrow-slide {
          animation: arrow-slide 1.6s ease-in-out infinite;
        }
        .animate-arrow-slide-delay {
          animation: arrow-slide 1.6s ease-in-out 0.4s infinite;
        }
        .animate-arrow-slide-delay2 {
          animation: arrow-slide 1.6s ease-in-out 0.8s infinite;
        }
      `}</style>
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <AnimatedSection>
          <div className="inline-flex items-center gap-2 rounded-full border border-alice-border bg-alice px-[11px] py-[7px] text-[12px] font-bold uppercase tracking-[0.04em] text-tufts">
            Simple by design
          </div>
          <h2
            className="mt-[22px] max-w-[760px] font-extrabold leading-[0.98] tracking-[-0.055em] max-sm:leading-[1]"
            style={{ fontSize: 'clamp(42px, 6vw, 76px)' }}
          >
            Four steps.
            <br />
            That's it.
          </h2>
          <p className="mt-6 max-w-[620px] text-[18px] leading-[1.7] text-muted">
            No complicated timeline. No editing knowledge required.
            Just select the part you want and export it.
          </p>
        </AnimatedSection>

        <div className="mt-[70px] flex flex-wrap items-center justify-center gap-4 max-lg:gap-3 max-sm:flex-col max-sm:gap-3">
          {steps.map((step, i) => (
            <div key={step.num} className="flex items-center gap-4 max-sm:gap-3">
              <AnimatedSection delay={i * 0.08}>
                <article className="group flex items-center gap-4 rounded-[20px] border border-line bg-white px-[40px] py-[22px] transition-all duration-400 hover:-translate-y-[7px] hover:border-[#b9d8f0] hover:shadow-[0_20px_70px_rgba(62,142,222,0.09)]">
                  <div className="grid h-[40px] w-[40px] flex-shrink-0 place-items-center rounded-[11px] bg-alice text-[11px] font-extrabold text-tufts">
                    {step.num}
                  </div>
                  <h3 className="text-[16px] font-bold tracking-[-0.02em]">{step.label}</h3>
                </article>
              </AnimatedSection>
              {i < steps.length - 1 && (
                <div className="relative flex-shrink-0 max-sm:hidden">
                  <ChevronRight className="h-5 w-5 text-tufts animate-arrow-slide" />
                  <ChevronRight className="absolute top-0 left-0 h-5 w-5 text-tufts/40 animate-arrow-slide-delay" />
                  <ChevronRight className="absolute top-0 left-0 h-5 w-5 text-tufts/20 animate-arrow-slide-delay2" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Features ─── */
function Features() {
  const features = [
    { num: '01', title: 'Ultra-lightweight', desc: 'Designed around one task, so the interface stays fast, responsive and focused.' },
    { num: '02', title: 'Precise trimming', desc: 'Control your start and end points with confidence using simple visual selection.' },
    { num: '03', title: 'Visual preview', desc: "See exactly what you're cutting before you export the final clip." },
    { num: '04', title: 'Fast export', desc: 'Finish the cut and move on. No unnecessary editing pipeline standing between you and the result.' },
    { num: '05', title: 'Local processing', desc: 'Your videos stay on your machine. No need to upload your footage to a cloud editor.' },
    { num: '06', title: 'No timeline', desc: "Cutting a video shouldn't require learning a professional editing interface." },
  ];

  return (
    <section id="features" className="bg-[#fbfdff] py-[140px] max-sm:py-[90px]">
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <AnimatedSection>
          <div className="inline-flex items-center gap-2 rounded-full border border-alice-border bg-alice px-[11px] py-[7px] text-[12px] font-bold uppercase tracking-[0.04em] text-tufts">
            Everything you need
          </div>
          <h2
            className="mt-[22px] max-w-[760px] font-extrabold leading-[0.98] tracking-[-0.055em] max-sm:leading-[1]"
            style={{ fontSize: 'clamp(42px, 6vw, 76px)' }}
          >
            Focused tools.
            <br />
            Zero clutter.
          </h2>
          <p className="mt-6 max-w-[620px] text-[18px] leading-[1.7] text-muted">
            SwiftCut isn't trying to replace a full video editor.
            It's designed for the moments when you don't need one.
          </p>
        </AnimatedSection>

        <div className="mt-[70px] grid grid-cols-3 gap-[14px] max-lg:grid-cols-2 max-sm:grid-cols-1">
          {features.map((f, i) => (
            <AnimatedSection key={f.num} delay={i * 0.06}>
              <article className="group rounded-[20px] border border-line bg-white p-[24px] transition-all duration-400 hover:-translate-y-[7px] hover:border-[#b9d8f0] hover:shadow-[0_20px_70px_rgba(62,142,222,0.09)]">
                <div className="flex items-center gap-3">
                  <div className="grid h-[36px] w-[36px] flex-shrink-0 place-items-center rounded-[10px] bg-alice text-[11px] font-extrabold text-tufts">
                    {f.num}
                  </div>
                  <h3 className="text-[16px] font-bold tracking-[-0.02em]">{f.title}</h3>
                </div>
                <p className="mt-[14px] text-[13px] leading-[1.6] text-muted">{f.desc}</p>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Formats ─── */
function Formats() {
  const formats = [
    { label: 'MP4', sub: 'Video format' },
    { label: 'MOV', sub: 'Video format' },
    { label: 'MKV', sub: 'Video format' },
    { label: 'AVI', sub: 'Video format' },
  ];

  return (
    <section id="formats" className="pb-[80px] pt-[140px] max-sm:pt-[90px]">
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <AnimatedSection>
          <div className="inline-flex items-center gap-2 rounded-full border border-alice-border bg-alice px-[11px] py-[7px] text-[12px] font-bold uppercase tracking-[0.04em] text-tufts">
            Built around your files
          </div>
          <h2
            className="mt-[22px] max-w-[760px] font-extrabold leading-[0.98] tracking-[-0.055em] max-sm:leading-[1]"
            style={{ fontSize: 'clamp(42px, 6vw, 76px)' }}
          >
            Bring the video.
            <br />
            We'll handle the cut.
          </h2>
          <p className="mt-6 max-w-[620px] text-[18px] leading-[1.7] text-muted">
            Work with the formats you already use without changing
            your workflow.
          </p>
        </AnimatedSection>

        <div className="mt-[65px] grid grid-cols-4 border-y border-line max-sm:grid-cols-2">
          {formats.map((fmt, i) => (
            <AnimatedSection key={fmt.label} delay={i * 0.08}>
              <div
                className={`py-[40px] text-center ${
                  i < formats.length - 1 ? 'border-r border-line max-sm:border-r-0' : ''
                } ${i < 2 ? 'max-sm:border-b max-sm:border-r-line' : 'max-sm:border-r-0'}`}
              >
                <strong className="block text-[28px] tracking-[-0.04em]">{fmt.label}</strong>
                <span className="mt-[5px] block text-[12px] text-muted">{fmt.sub}</span>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Privacy ─── */
function Privacy() {
  return (
    <section className="bg-gradient-to-br from-[#f7fcff] to-alice py-[130px] max-sm:py-[90px]">
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <AnimatedSection>
          <div className="grid grid-cols-2 items-center gap-[80px] rounded-[40px] border border-[#d9e9f5] bg-white p-[70px] shadow-[0_30px_100px_rgba(20,70,110,0.13)] max-lg:grid-cols-1 max-lg:p-[45px] max-sm:p-[30px] max-sm:rounded-[25px]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-alice-border bg-alice px-[11px] py-[7px] text-[12px] font-bold uppercase tracking-[0.04em] text-tufts">
                Local by design
              </div>
              <h2 className="mt-5 text-[clamp(42px,5vw,65px)] font-extrabold leading-none tracking-[-0.06em]">
                Your footage
                <br />
                stays yours.
              </h2>
              <p className="mt-[22px] leading-[1.7] text-muted">
                SwiftCut processes your videos locally on your
                computer. Your footage doesn't need to leave your
                machine just because you want to cut it.
              </p>
            </div>

            <div className="grid min-h-[310px] place-items-center max-sm:min-h-[240px]">
              <div className="grid h-[230px] w-[230px] place-items-center rounded-full border border-[#c9e1f3] shadow-[0_0_0_35px_rgba(119,181,254,0.06),0_0_0_70px_rgba(119,181,254,0.035)]">
                <div className="grid h-[100px] w-[100px] place-items-center rounded-[28px] bg-gradient-to-br from-tufts to-sky text-white shadow-[0_20px_50px_rgba(62,142,222,0.3)]">
                  <Scissors className="h-6 w-6" />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Why SwiftCut (Comparison) ─── */
function WhySwiftCut() {
  const swiftcut = [
    'Ultra-fast trimming',
    'Minimal learning curve',
    'Instant export',
    'Local processing',
    'Focused workspace',
  ];
  const editors = [
    'Bloated timelines',
    'Unnecessary features',
    'Slow rendering',
    'Cloud dependency',
    'Complex interfaces',
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-alice to-white py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(119,181,254,0.06),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-alice-border bg-alice px-[11px] py-[7px] text-[12px] font-bold uppercase tracking-[0.04em] text-tufts">
            Why SwiftCut
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-5xl">
            Less editing.{' '}
            <span className="text-tufts">More doing.</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection className="mx-auto mt-14 grid max-w-2xl gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-tufts/15 bg-white p-7 shadow-[0_4px_20px_-4px_rgba(62,142,222,0.08)]">
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-tufts text-white">
                <Scissors className="h-4 w-4" />
              </div>
              <span className="font-display text-sm font-semibold text-ink">SwiftCut</span>
            </div>
            <ul className="space-y-3">
              {swiftcut.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-ink/70">
                  <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-tufts/10">
                    <Check className="h-3 w-3 text-tufts" strokeWidth={3} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-[#fbfdff] p-7">
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-200 text-muted">
                <Monitor className="h-4 w-4" />
              </div>
              <span className="font-display text-sm font-semibold text-muted">Traditional Editors</span>
            </div>
            <ul className="space-y-3">
              {editors.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-muted/70">
                  <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-slate-100">
                    <Minus className="h-3 w-3 text-muted" strokeWidth={3} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Tagline ─── */
function Tagline() {
  return (
    <section className="bg-alice py-[180px] text-center max-sm:py-[90px]">
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <AnimatedSection>
          <h2
            className="mx-auto max-w-[1000px] font-extrabold leading-[0.92] tracking-[-0.065em]"
            style={{ fontSize: 'clamp(48px, 8vw, 100px)' }}
          >
            Do less.
            <br />
            <span className="text-tufts">Do it better.</span>
            <br />
            Do it faster.
          </h2>
          <p className="mx-auto mt-[30px] max-w-[560px] text-[17px] leading-[1.7] text-muted">
            SwiftCut isn't trying to become another giant video editor.
            It's taking the opposite approach.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Final CTA ─── */
function FinalCTA() {
  return (
    <section id="download" className="py-[170px] text-center max-sm:py-[110px]">
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <AnimatedSection>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-alice-border bg-alice px-[11px] py-[7px] text-[12px] font-bold uppercase tracking-[0.04em] text-tufts">
            Stop editing everything
          </div>
          <h2
            className="font-extrabold leading-[0.9] tracking-[-0.075em]"
            style={{ fontSize: 'clamp(55px, 9vw, 105px)' }}
          >
            Just cut it.
            <br />
            <span className="text-tufts">Done.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-[500px] text-muted">
            A focused video trimmer for the moments when a full
            editor is simply too much.
          </p>
          <a
            href="#"
            className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-[9px] rounded-[14px] bg-tufts px-5 text-[14px] font-bold text-white shadow-[0_12px_30px_rgba(62,142,222,0.25)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_18px_40px_rgba(62,142,222,0.32)]"
          >
            Download SwiftCut
            <span>&rarr;</span>
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-line py-[35px]">
      <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="flex items-center gap-[9px] text-[17px] font-extrabold tracking-[-0.04em]">
          <img src="/logo.png" alt="SwiftCut" className="h-[38px] w-[38px] rounded-[10px] object-cover" />
          SwiftCut
        </div>
        <div className="text-[12px] text-[#8b99a8]">Trim videos. Nothing else.</div>
        <div className="flex gap-[22px] text-[12px] text-[#7d8d9d]">
          <a href="#" className="transition-colors duration-200 hover:text-tufts">GitHub</a>
          <a href="#" className="transition-colors duration-200 hover:text-tufts">Privacy</a>
          <a href="#" className="transition-colors duration-200 hover:text-tufts">Releases</a>
        </div>
      </div>
    </footer>
  );
}

/* ─── App ─── */
export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink antialiased">
      <Nav />
      <Hero />
      <Statement />
      <Workflow />
      <Features />
      <Formats />
      <Privacy />
      <WhySwiftCut />
      <Tagline />
      <FinalCTA />
      <Footer />
    </div>
  );
}
