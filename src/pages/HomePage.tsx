import {ArrowRight, FileText} from 'lucide-react';
import {motion} from 'motion/react';
import {ResponsiveImage} from '../components/ResponsiveImage';
import {AppRoute, NavigateOptions} from '../types/navigation';

interface HomePageProps {
  onNavigate: (route: AppRoute, options?: NavigateOptions) => void;
}

const PROPOSED_PILLARS = [
  {
    index: '01',
    title: 'Energy',
    description:
      'Conceptual category centered on pre-session readiness for active routines. Formulation, caffeine status, and final specifications remain pending.',
  },
  {
    index: '02',
    title: 'Strength',
    description:
      'Conceptual category aligned with resistance training, compound lifts, and disciplined strength programming. No finished ingredient profile is published yet.',
  },
  {
    index: '03',
    title: 'Endurance',
    description:
      'Conceptual category oriented toward sustained training sessions, conditioning blocks, and everyday movement across sports.',
  },
];

const ACTIVE_GALLERY = [
  {
    title: 'Battle Ropes',
    context: 'High-Output Conditioning',
    src: '/assets/aistudio/03-battle-ropes-pair_5ea77ba9.jpg',
    alt: 'Conceptual training photograph of a man and woman performing battle rope intervals in a gym',
  },
  {
    title: 'Treadmill',
    context: 'Paced Running & Intervals',
    src: '/assets/aistudio/06-woman-treadmill-running_965ba0d7.jpg',
    alt: 'Conceptual training photograph of a woman running on a treadmill inside a fitness facility',
  },
  {
    title: 'Cycling',
    context: 'Road & Climb Endurance',
    src: '/assets/aistudio/07-man-cycling_9e5f97e4.jpg',
    alt: 'Conceptual endurance photograph of a man cycling uphill on a mountain road',
  },
  {
    title: 'Dumbbell Lunge',
    context: 'Unilateral Strength Work',
    src: '/assets/aistudio/08-woman-dumbbell-lunge_1a318972.jpg',
    alt: 'Conceptual strength-training photograph of a woman performing dumbbell lunges in a gym',
  },
];

const USAGE_STEPS = [
  {
    step: '01',
    title: 'Measure',
    detail:
      'Add the finalized serving measure to cold water. Exact scoop weight and serving count remain pending final specification.',
  },
  {
    step: '02',
    title: 'Mix',
    detail:
      'Shake in a clean bottle until dissolved. Container instructions will reflect finalized testing.',
  },
  {
    step: '03',
    title: 'Train',
    detail:
      'Use around planned activity strictly according to the finalized printed label directions upon launch.',
  },
];

const DIFFERENTIATORS = [
  {
    title: 'Planned Label Transparency',
    body: 'KINETIQ is structured around clear, individual ingredient disclosure once finalized—avoiding opaque proprietary blends.',
  },
  {
    title: 'Built for Men and Women Equally',
    body: 'Created for an inclusive active audience across weight rooms, tracks, roads, and everyday fitness routines.',
  },
  {
    title: 'Honest Pre-Launch Disclosure',
    body: 'No invented nutritional numbers, no fabricated customer reviews, and no unsupported claims while formulation is pending.',
  },
];

export function HomePage({onNavigate}: HomePageProps) {
  return (
    <div>
      {/* 1. HERO SECTION — Matches approved homepage mockup */}
      <section
        aria-labelledby="hero-heading"
        className="kinetiq-hero-facets relative border-b border-white/12 overflow-hidden"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            <motion.div
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-6 space-y-6"
            >
              <h1
                id="hero-heading"
                className="font-display font-bold uppercase text-[#F5F7FA] tracking-[0.01em] leading-[0.94] text-[52px] sm:text-[68px] lg:text-[82px]"
              >
                <span className="block">ENERGY. STRENGTH.</span>
                <span className="block">ENDURANCE.</span>
              </h1>

              <p className="text-[18px] sm:text-[20px] leading-[1.6] text-[#E4E9F0] max-w-[490px] font-normal">
                A premium performance nutrition concept for people who train, compete, and live active.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/formula')}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#39A9FF] hover:bg-[#5BB9FF] text-[#FFFFFF] font-semibold text-[17px] px-8 py-4 rounded-lg shadow-[0_0_28px_rgba(57,169,255,0.35)] hover:shadow-[0_0_32px_rgba(57,169,255,0.5)] transition-all duration-150 min-h-[52px] cursor-pointer whitespace-nowrap"
                >
                  <span>Explore the Formula</span>
                </button>
              </div>
            </motion.div>

            {/* Right hero product visual — matte black shaker with blue mist */}
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-6 relative flex items-center justify-center"
            >
              <div className="relative w-full max-w-[500px] aspect-square rounded-xl overflow-hidden bg-[#090D12] flex items-center justify-center">
                <ResponsiveImage
                  src="/assets/aistudio/1000000688_0_jd1i_596ae1d1.jpg"
                  alt="Matte black KINETIQ performance shaker bottle surrounded by subtle cool blue mist on a dark textured surface — conceptual product visual"
                  loading="eager"
                  fallbackTitle="KINETIQ Shaker Concept"
                  className="w-full h-full object-contain"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_36px_12px_#090D12]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. THREE-CARD STRIP — Matches approved homepage mockup */}
      <section
        aria-label="Key pillars overview"
        className="bg-[#0B1016] border-b border-white/10 py-10 sm:py-12"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Train Together */}
            <article className="bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] w-full bg-[#0E131B] overflow-hidden border-b border-white/10">
                <ResponsiveImage
                  src="/assets/aistudio/1000000687_1_asz5_cb098bd1.jpg"
                  alt="Conceptual gym visual showing an athletic man and woman drinking from matte black shakers"
                  loading="lazy"
                  fallbackTitle="Train Together"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-6 py-6 text-center flex-1 flex flex-col justify-center">
                <h2 className="font-display font-bold uppercase text-[24px] tracking-[0.03em] text-[#F5F7FA]">
                  TRAIN TOGETHER
                </h2>
                <p className="mt-2.5 text-[16px] leading-[1.6] text-[#C2CDD8]">
                  Built for men and women who show up and put in the work.
                </p>
              </div>
            </article>

            {/* Card 2: Made to Move */}
            <article className="bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] w-full bg-[#0E131B] overflow-hidden border-b border-white/10">
                <ResponsiveImage
                  src="/assets/aistudio/1000000686_2_tr6m_1cfb16f0.jpg"
                  alt="Conceptual training visual showing an athletic woman preparing to lift a loaded barbell in a sunlit gym"
                  loading="lazy"
                  fallbackTitle="Made to Move"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="px-6 py-6 text-center flex-1 flex flex-col justify-center">
                <h2 className="font-display font-bold uppercase text-[24px] tracking-[0.03em] text-[#F5F7FA]">
                  MADE TO MOVE
                </h2>
                <p className="mt-2.5 text-[16px] leading-[1.6] text-[#C2CDD8]">
                  Strength training, sport, and everyday active life.
                </p>
              </div>
            </article>

            {/* Card 3: Formula Pending */}
            <article className="bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] w-full bg-[#0D1219] border-b border-white/10 flex items-center justify-center">
                <div className="w-16 h-16 rounded-xl border-2 border-[#C2CDD8]/70 bg-[#151C25] flex items-center justify-center">
                  <FileText className="w-8 h-8 text-[#C5CFD9]" aria-hidden="true" />
                </div>
              </div>
              <div className="px-6 py-6 text-center flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display font-bold uppercase text-[24px] tracking-[0.03em] text-[#F5F7FA]">
                    FORMULA PENDING
                  </h2>
                  <p className="mt-2.5 text-[16px] leading-[1.6] text-[#C2CDD8]">
                    Full nutrition and ingredient details will be published when finalized.
                  </p>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/formula')}
                    className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#5CB8FF] hover:text-[#7CC8FF] transition-colors cursor-pointer py-1"
                  >
                    <span>View pending specifications</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. FULL-WIDTH KINETIQ CONCEPT BANNER */}
      <section
        aria-label="KINETIQ wide brand banner"
        className="w-full bg-[#090D12] border-b border-white/10"
      >
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="w-full overflow-hidden bg-[#090D12]">
            <ResponsiveImage
              src="/assets/aistudio/01-kinetiq-hero-banner_303d57df.jpg"
              alt="Wide conceptual KINETIQ Performance Nutrition banner showing a man and woman drinking from black shakers on either side of the KINETIQ Energy Strength Endurance emblem"
              loading="lazy"
              fallbackTitle="KINETIQ Performance Nutrition Banner"
              className="w-full h-auto block object-contain"
            />
          </div>
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[15px] text-[#C2CDD8]">
            <span>
              Conceptual brand banner artwork — draft preview only.
            </span>
            <span>
              Name provisional pending trademark &amp; domain checks · Specifications pending
            </span>
          </div>
        </div>
      </section>

      {/* 4. BRAND POSITIONING & LIFESTYLE IMAGERY (MAN & WOMAN DRINKING) */}
      <section
        aria-labelledby="positioning-heading"
        className="py-16 sm:py-24 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
                Concept Overview
              </p>
              <h2
                id="positioning-heading"
                className="font-display font-bold uppercase text-[36px] sm:text-[46px] leading-[1.02] text-[#F5F7FA]"
              >
                Disciplined Nutrition Without the Noise
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 text-[17px] sm:text-[18px] leading-[1.75] text-[#C2CDD8]">
              <p className="text-[#F5F7FA]">
                KINETIQ is an unpublished performance nutrition concept created for active men and
                women who train, compete, and stay consistent in everyday life.
              </p>
              <p>
                Every formulation detail, serving size, and nutritional value remains pending final
                development. All imagery shown across this site is conceptual and never represents
                real customers or endorsements.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="w-full bg-[#090D12] border-b border-white/10 flex items-center justify-center flex-1">
                <ResponsiveImage
                  src="/assets/aistudio/01-man-drinking-kinetiq_5f7ef84e.jpg"
                  alt="Conceptual gym lifestyle image of a man drinking from a black KINETIQ shaker bottle"
                  loading="lazy"
                  fallbackTitle="Men's Active Lifestyle Concept"
                  className="w-full h-auto object-contain"
                />
              </div>
              <figcaption className="p-6 sm:p-7 space-y-1.5">
                <h3 className="font-display font-bold uppercase text-[24px] text-[#F5F7FA]">
                  Built for Training Sessions
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                  Conceptual active-lifestyle photography illustrating everyday gym hydration.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="w-full bg-[#090D12] border-b border-white/10 flex items-center justify-center flex-1">
                <ResponsiveImage
                  src="/assets/aistudio/02-woman-drinking-kinetiq_45156ce4.jpg"
                  alt="Conceptual gym lifestyle image of a woman drinking from a black KINETIQ shaker bottle"
                  loading="lazy"
                  fallbackTitle="Women's Active Lifestyle Concept"
                  className="w-full h-auto object-contain"
                />
              </div>
              <figcaption className="p-6 sm:p-7 space-y-1.5">
                <h3 className="font-display font-bold uppercase text-[24px] text-[#F5F7FA]">
                  Designed for Daily Consistency
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                  Conceptual brand imagery created for the unpublished KINETIQ preview—not a real
                  customer testimonial.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. PROPOSED BENEFIT CATEGORIES */}
      <section
        aria-labelledby="benefits-heading"
        className="bg-[#0C1118] py-16 sm:py-24 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-4">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Tagline Architecture
            </p>
            <h2
              id="benefits-heading"
              className="font-display font-bold uppercase text-[36px] sm:text-[46px] leading-[1.02] text-[#F5F7FA]"
            >
              Energy. Strength. Endurance.
            </h2>
            <p className="text-[17px] leading-[1.7] text-[#C2CDD8]">
              Proposed category structure guiding concept development. No clinical claims,
              physiological promises, or finalized ingredient effects are stated here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROPOSED_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-[#151C25] border border-white/10 rounded-xl p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[15px] font-semibold text-[#5CB8FF] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="font-display font-bold uppercase text-[30px] tracking-[0.02em] text-[#F5F7FA] mt-2">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.7] text-[#C2CDD8]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRODUCT & FLAVOR PRESENTATION (THREE-FLAVORS SHAKERS) + HOW TO USE */}
      <section
        aria-labelledby="how-to-use-heading"
        className="py-16 sm:py-24 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <figure className="rounded-xl overflow-hidden border border-white/10 bg-[#151C25]">
                <div className="w-full bg-[#090D12] overflow-hidden">
                  <ResponsiveImage
                    src="/assets/aistudio/04-three-flavors-shakers_a3378b91.jpg"
                    alt="Conceptual product lineup displaying three matte black KINETIQ shakers with blue, red, and purple lids alongside blueberry, strawberry, and grape fruit visuals"
                    loading="lazy"
                    fallbackTitle="Three-Flavors Shaker Concept"
                    className="w-full h-auto object-contain block"
                  />
                </div>
                <figcaption className="px-6 py-4 border-t border-white/10 text-[15px] text-[#C2CDD8]">
                  Conceptual flavor &amp; vessel presentation. Final flavors, ingredients, and
                  nutrition facts are pending.
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
                  Product Presentation &amp; Proposed Use
                </p>
                <h2
                  id="how-to-use-heading"
                  className="font-display font-bold uppercase text-[36px] sm:text-[44px] leading-[1.02] text-[#F5F7FA]"
                >
                  Simple Daily Preparation
                </h2>
                <p className="text-[17px] leading-[1.7] text-[#C2CDD8]">
                  KINETIQ is envisioned as an easy-to-mix format paired with durable shaker gear.
                  Final scoop size, water ratio, and flavor lineup remain pending publication.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {USAGE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="bg-[#151C25] border border-white/10 rounded-xl p-5 space-y-2"
                  >
                    <span className="font-mono text-[15px] font-semibold text-[#5CB8FF] tabular-nums">
                      Step {item.step}
                    </span>
                    <h3 className="font-display font-bold uppercase text-[24px] text-[#F5F7FA]">
                      {item.title}
                    </h3>
                    <p className="text-[16px] leading-[1.6] text-[#C2CDD8]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ACTIVE-LIFESTYLE GALLERY STRIP (BATTLE ROPES, TREADMILL, CYCLING, DUMBBELL LUNGE) */}
      <section
        aria-labelledby="gallery-heading"
        className="bg-[#0C1118] py-16 sm:py-24 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
                Active-Lifestyle Gallery
              </p>
              <h2
                id="gallery-heading"
                className="font-display font-bold uppercase text-[36px] sm:text-[46px] leading-[1.02] text-[#F5F7FA]"
              >
                Across Every Training Discipline
              </h2>
            </div>
            <p className="text-base text-[#C2CDD8] max-w-md">
              Conceptual brand imagery illustrating conditioning, running, cycling, and strength
              sessions—not real customers or testimonials.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACTIVE_GALLERY.map((item) => (
              <figure
                key={item.title}
                className="bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="w-full bg-[#090D12] border-b border-white/10">
                  <ResponsiveImage
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    fallbackTitle={item.title}
                    className="w-full h-auto block object-contain"
                  />
                </div>
                <figcaption className="p-5 space-y-1 flex-1">
                  <h3 className="font-display font-bold uppercase text-[22px] tracking-[0.02em] text-[#F5F7FA]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] text-[#C2CDD8]">{item.context}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BRAND DIFFERENTIATION */}
      <section
        aria-labelledby="differentiation-heading"
        className="py-16 sm:py-24 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Why KINETIQ
            </p>
            <h2
              id="differentiation-heading"
              className="font-display font-bold uppercase text-[36px] sm:text-[46px] leading-[1.02] text-[#F5F7FA]"
            >
              A Different Standard for Concept Clarity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DIFFERENTIATORS.map((item) => (
              <div key={item.title} className="space-y-3 border-t border-white/15 pt-6">
                <h3 className="text-[20px] font-bold text-[#F5F7FA]">{item.title}</h3>
                <p className="text-[17px] leading-[1.7] text-[#C2CDD8]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section aria-labelledby="final-cta-heading" className="bg-[#0D131B] py-16 sm:py-24">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <h2
            id="final-cta-heading"
            className="font-display font-bold uppercase text-[40px] sm:text-[54px] leading-[1.0] text-[#F5F7FA]"
          >
            Review Pending Formula &amp; Brand Details
          </h2>
          <p className="text-[18px] leading-[1.7] text-[#C2CDD8] max-w-2xl mx-auto">
            Explore the Nutrition Facts placeholder template and allergen plan on the Formula page,
            or visit the Company page for brand context and inquiry drafts.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/formula')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#39A9FF] hover:bg-[#5BB9FF] text-white font-semibold text-[17px] px-8 py-4 rounded-lg shadow-[0_0_24px_rgba(57,169,255,0.3)] transition-all duration-150 min-h-[52px] cursor-pointer whitespace-nowrap"
            >
              <span>Explore the Formula</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/company')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#151C25] hover:bg-[#1C2632] text-[#F5F7FA] border border-white/15 font-semibold text-[17px] px-8 py-4 rounded-lg transition-colors duration-150 min-h-[52px] cursor-pointer whitespace-nowrap"
            >
              <span>Company &amp; Inquiries</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
