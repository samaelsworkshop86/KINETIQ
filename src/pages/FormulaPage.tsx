import {AlertCircle, ArrowRight, Coffee, ShieldAlert} from 'lucide-react';
import {FaqAccordion, FaqItem} from '../components/FaqAccordion';
import {ResponsiveImage} from '../components/ResponsiveImage';
import {AppRoute, NavigateOptions} from '../types/navigation';

interface FormulaPageProps {
  onNavigate: (route: AppRoute, options?: NavigateOptions) => void;
}

const NUTRITION_ROWS = [
  {label: 'Calories', amount: 'XX', indent: false},
  {label: 'Total Carbohydrate', amount: 'XX g', indent: false},
  {label: 'Sugars', amount: 'XX g', indent: true},
  {label: 'Protein', amount: 'XX g', indent: false},
  {label: 'Sodium', amount: 'XX mg', indent: false},
  {label: 'Potassium', amount: 'XX mg', indent: false},
  {label: 'Performance Blend', amount: 'Pending', indent: false},
];

const INGREDIENT_CATEGORIES = [
  {
    category: '01. Energy & Readiness Complex',
    status: 'Pending Final Formulation',
    summary:
      'Reserved for finalized energy-support compounds. Exact active ingredients, standardization percentages, and milligram amounts will be listed without proprietary blend masking.',
  },
  {
    category: '02. Strength & Output Support',
    status: 'Pending Final Formulation',
    summary:
      'Reserved for training-support substrates pending final R&D validation and stability testing.',
  },
  {
    category: '03. Hydration & Electrolyte Balance',
    status: 'Pending Final Formulation',
    summary:
      'Reserved for balanced mineral salts selected for solubility and clean taste across varied training environments.',
  },
  {
    category: '04. Flavor, Sweeteners & Other Ingredients',
    status: 'Pending Final Formulation',
    summary:
      'Flavoring systems, acidity regulators, and sweetener disclosures will be itemized completely prior to production.',
  },
];

const FORMULA_FAQS: FaqItem[] = [
  {
    id: 'why-pending',
    question: 'Why are nutritional quantities and ingredients currently marked as pending or XX?',
    answer:
      'KINETIQ is an unpublished performance nutrition concept. Rather than displaying placeholder numbers that could be mistaken for verified lab values, every nutritional figure and ingredient dosage is explicitly held as XX / pending until final formulation and third-party analytical verification are complete.',
  },
  {
    id: 'proprietary-blends',
    question: 'Will KINETIQ use proprietary blends when the formula is published?',
    answer:
      'No. The planned product specification is committed to transparent, individual ingredient quantities per serving so users know exactly what they are taking.',
  },
  {
    id: 'caffeine-status',
    question: 'Does the proposed formula contain caffeine?',
    answer:
      'Caffeine content is currently pending final product scoping. Whether the flagship formula includes a disclosed milligram level of caffeine or launches alongside a stimulant-free option will be clearly stated in the Caffeine Disclosure section before release.',
  },
  {
    id: 'allergens',
    question: 'How will allergen and facility cross-contact details be handled?',
    answer:
      'Once a manufacturing partner is finalized, full major-allergen statements and shared-equipment notices will be published directly on this page and on the physical container label.',
  },
  {
    id: 'conceptual-images',
    question: 'Are the product renders and flavor visuals final packaging?',
    answer:
      'No. All shaker photography and three-flavor lineups are conceptual draft visuals created for this unpublished preview. No verified customer testimonials exist yet.',
  },
];

const REVIEW_PLACEHOLDERS = [
  {
    slot: 'Sample Placeholder 01',
    heading: 'Verified Customer Review Pending',
    note: 'Reserved for post-launch verified buyer feedback covering mixability, flavor profile, and daily training fit.',
  },
  {
    slot: 'Sample Placeholder 02',
    heading: 'Verified Customer Review Pending',
    note: 'Reserved for verified strength and conditioning feedback once finished units ship.',
  },
  {
    slot: 'Sample Placeholder 03',
    heading: 'Verified Customer Review Pending',
    note: 'Reserved for verified endurance and sport-routine feedback after product availability.',
  },
];

export function FormulaPage({onNavigate}: FormulaPageProps) {
  return (
    <div>
      {/* 1. PAGE HEADER & PENDING STATE BANNER */}
      <section className="kinetiq-hero-facets border-b border-white/12 py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Formula &amp; Specifications
            </p>
            <h1 className="font-display font-bold uppercase text-[46px] sm:text-[62px] leading-[0.96] text-[#F5F7FA]">
              Product Information Pending
            </h1>
            <p className="text-[18px] leading-[1.7] text-[#C2CDD8]">
              This page presents the conceptual KINETIQ shaker and flavor visuals alongside our
              pending Supplement Facts template. Genuine formulation quantities, ingredients, and
              verified reviews have not yet been supplied.
            </p>
          </div>

          <div
            role="status"
            className="bg-[#151C25] border border-[#39A9FF]/45 rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-4"
          >
            <AlertCircle className="w-6 h-6 text-[#39A9FF] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <h2 className="text-[18px] font-bold text-[#F5F7FA]">
                Notice: Unpublished Draft Specification (XX Placeholder Template)
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                No nutritional values, active dosages, certifications, or clinical claims are
                published in this draft. Final figures will replace the XX placeholders only after
                formulation lock and laboratory verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHAKER PRODUCT SHOT & THREE-FLAVORS CONCEPT VISUALS */}
      <section
        aria-labelledby="product-visuals-heading"
        className="bg-[#0B1016] py-14 sm:py-16 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Conceptual Product &amp; Flavor Exploration
            </p>
            <h2
              id="product-visuals-heading"
              className="font-display font-bold uppercase text-[32px] sm:text-[40px] leading-[1.02] text-[#F5F7FA]"
            >
              Shaker Format &amp; Flavor Concept
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <figure className="md:col-span-5 bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="w-full flex-1 bg-[#090D12] border-b border-white/10 flex items-center justify-center">
                <ResponsiveImage
                  src="/assets/aistudio/03-kinetiq-shaker-product_831180c5.jpg"
                  alt="Matte black KINETIQ branded shaker bottle with electric blue cap accent and water droplets — conceptual product shot"
                  loading="lazy"
                  fallbackTitle="KINETIQ Shaker Product Shot"
                  className="w-full h-auto max-h-[340px] object-contain"
                />
              </div>
              <figcaption className="p-6 space-y-1.5">
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">
                  Primary Vessel Concept
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                  Conceptual KINETIQ shaker bottle design. Vessel capacity and accessories are
                  pending production specification.
                </p>
              </figcaption>
            </figure>

            <figure className="md:col-span-7 bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="w-full flex-1 bg-[#090D12] border-b border-white/10 flex items-center justify-center">
                <ResponsiveImage
                  src="/assets/aistudio/04-three-flavors-shakers_a3378b91.jpg"
                  alt="Three conceptual KINETIQ shakers in blue, red, and purple lid variants with fruit visuals — pending flavor exploration"
                  loading="lazy"
                  fallbackTitle="Three-Flavors Concept Lineup"
                  className="w-full h-auto max-h-[340px] object-contain"
                />
              </div>
              <figcaption className="p-6 space-y-1.5">
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">
                  Three-Flavor Exploration (Pending)
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                  Conceptual flavor visualization only. Final flavor names, natural/artificial
                  flavoring disclosures, and colorants remain pending formulation.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. NATIVE NUTRITION FACTS TABLE & SERVING INFORMATION */}
      <section
        aria-labelledby="nutrition-facts-heading"
        className="py-16 sm:py-20 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Clean native HTML/CSS Nutrition Facts Table */}
            <div className="lg:col-span-6 min-w-0">
              <div className="w-full bg-[#111720] border-2 border-[#F5F7FA]/85 rounded-xl p-5 sm:p-7 text-[#F5F7FA] overflow-hidden">
                <div className="border-b-[6px] border-[#F5F7FA] pb-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2
                      id="nutrition-facts-heading"
                      className="font-display font-bold uppercase text-[34px] sm:text-[40px] leading-none tracking-tight text-[#F5F7FA]"
                    >
                      Nutrition Facts
                    </h2>
                    <span className="font-mono text-base font-semibold text-[#5CB8FF]">
                      Pending
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-[16px] sm:text-[17px]">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[#C2CDD8]">Serving Size</span>
                      <span className="font-mono font-semibold text-[#5CB8FF] text-right">
                        XX (pending)
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[#C2CDD8]">Servings Per Container</span>
                      <span className="font-mono font-semibold text-[#5CB8FF] text-right">
                        XX (pending)
                      </span>
                    </div>
                  </div>
                </div>

                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">
                    KINETIQ Nutrition Facts pending placeholder table
                  </caption>
                  <thead>
                    <tr className="border-b-[3px] border-[#F5F7FA]">
                      <th
                        scope="col"
                        className="py-3 pr-3 text-[16px] font-semibold uppercase tracking-wide text-[#C2CDD8]"
                      >
                        Amount Per Serving
                      </th>
                      <th
                        scope="col"
                        className="py-3 pl-3 text-right text-[16px] font-semibold uppercase tracking-wide text-[#C2CDD8] whitespace-nowrap"
                      >
                        Value
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/15">
                    {NUTRITION_ROWS.map((row) => (
                      <tr key={row.label}>
                        <th
                          scope="row"
                          className={`py-3.5 pr-3 text-[16px] sm:text-[17px] text-[#F5F7FA] ${
                            row.indent ? 'pl-5 font-normal text-[#E4E9F0]' : 'font-semibold'
                          }`}
                        >
                          {row.label}
                        </th>
                        <td className="py-3.5 pl-3 text-right font-mono tabular-nums text-[16px] sm:text-[17px] font-semibold text-[#5CB8FF] whitespace-nowrap">
                          {row.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="border-t-[4px] border-[#F5F7FA] pt-4 mt-1 text-[16px] leading-[1.6] text-[#C2CDD8] space-y-2">
                  <p>* Percent Daily Values (DV) are based on a 2,000 calorie diet.</p>
                  <p className="text-[#E4E9F0]">
                    Pending Notice: All XX entries are unpopulated placeholders. Final nutritional
                    quantities, ingredients, and disclosures will be published once finalized.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Serving Information & Preparation */}
            <div className="lg:col-span-6 min-w-0 space-y-8">
              <div className="space-y-3">
                <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
                  Serving Structure
                </p>
                <h2 className="font-display font-bold uppercase text-[34px] sm:text-[42px] leading-[1.02] text-[#F5F7FA]">
                  Serving Information &amp; Directions
                </h2>
                <p className="text-[17px] leading-[1.7] text-[#C2CDD8]">
                  All physical serving parameters are currently in placeholder status while
                  formulation tolerances and scoop density are finalized.
                </p>
              </div>

              <div className="bg-[#151C25] border border-white/10 rounded-xl divide-y divide-white/10">
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[16px] font-semibold text-[#F5F7FA]">Format</span>
                  <span className="text-[16px] text-[#C2CDD8]">
                    Mixable Powder Concept (Pending)
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[16px] font-semibold text-[#F5F7FA]">Scoop Weight</span>
                  <span className="text-[16px] font-mono text-[#5CB8FF]">XX (pending)</span>
                </div>
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[16px] font-semibold text-[#F5F7FA]">Container Yield</span>
                  <span className="text-[16px] font-mono text-[#5CB8FF]">XX Servings (Pending)</span>
                </div>
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[16px] font-semibold text-[#F5F7FA]">
                    Flavor Options
                  </span>
                  <span className="text-[16px] text-[#C2CDD8]">Pending Final Selection</span>
                </div>
              </div>

              <div className="bg-[#151C25] border border-white/10 rounded-xl p-6 sm:p-7 space-y-3">
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">
                  Directions for Use (Sample Placeholder)
                </h3>
                <p className="text-[16px] leading-[1.7] text-[#C2CDD8]">
                  Mix one finalized serving with cold water in a clean shaker bottle before or
                  during physical training. Do not exceed the finalized daily serving guidance once
                  published. Consult a qualified healthcare professional before using any dietary
                  supplement if you are pregnant, nursing, taking medication, or have a medical
                  condition.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INGREDIENT BREAKDOWN */}
      <section
        aria-labelledby="ingredients-heading"
        className="bg-[#0C1118] py-16 sm:py-20 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Planned Architecture
            </p>
            <h2
              id="ingredients-heading"
              className="font-display font-bold uppercase text-[34px] sm:text-[44px] leading-[1.02] text-[#F5F7FA]"
            >
              Ingredient Breakdown (Pending)
            </h2>
            <p className="text-[17px] leading-[1.7] text-[#C2CDD8]">
              Below is the planned organizational layout for KINETIQ&apos;s full ingredient
              disclosure. Specific compounds and milligram counts are not invented or estimated here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INGREDIENT_CATEGORIES.map((item) => (
              <article
                key={item.category}
                className="bg-[#151C25] border border-white/10 rounded-xl p-7 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[19px] font-bold text-[#F5F7FA]">{item.category}</h3>
                  <span className="text-[15px] font-mono font-medium text-[#5CB8FF]">{item.status}</span>
                </div>
                <p className="text-[16px] leading-[1.7] text-[#C2CDD8]">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ALLERGEN & CAFFEINE DISCLOSURES */}
      <section
        aria-labelledby="disclosures-heading"
        className="py-16 sm:py-20 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Safety &amp; Labeling Plan
            </p>
            <h2
              id="disclosures-heading"
              className="font-display font-bold uppercase text-[34px] sm:text-[44px] leading-[1.02] text-[#F5F7FA]"
            >
              Allergen &amp; Caffeine Disclosures
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#151C25] border border-white/10 rounded-xl p-7 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-6 h-6 text-[#39A9FF] shrink-0" aria-hidden="true" />
                <h3 className="text-[20px] font-bold text-[#F5F7FA]">
                  Allergen Information — Pending
                </h3>
              </div>
              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#C2CDD8]">
                Major allergen presence and shared-facility disclosures (including milk, soy, eggs,
                wheat, peanuts, tree nuts, fish, crustacean shellfish, and sesame) cannot be
                certified until manufacturing site selection and batch documentation are finalized.
              </p>
              <p className="text-[15px] font-mono text-[#C2CDD8] pt-2 border-t border-white/10">
                Status: Pending Co-Manufacturer Verification
              </p>
            </div>

            <div className="bg-[#151C25] border border-white/10 rounded-xl p-7 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <Coffee className="w-6 h-6 text-[#39A9FF] shrink-0" aria-hidden="true" />
                <h3 className="text-[20px] font-bold text-[#F5F7FA]">
                  Caffeine Disclosure — Pending
                </h3>
              </div>
              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#C2CDD8]">
                Exact caffeine content per serving—and whether KINETIQ launches in caffeinated,
                low-stimulant, or stimulant-free variants—is pending final formulation lock. Exact
                milligrams from all sources will be printed prominently on the label.
              </p>
              <p className="text-[15px] font-mono text-[#C2CDD8] pt-2 border-t border-white/10">
                Status: Exact mg Per Serving Pending
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-[#0C1118] py-16 sm:py-20 border-b border-white/10 scroll-mt-24"
      >
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="space-y-3">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Questions &amp; Answers
            </p>
            <h2
              id="faq-heading"
              className="font-display font-bold uppercase text-[34px] sm:text-[44px] leading-[1.02] text-[#F5F7FA]"
            >
              Formula &amp; Concept FAQ
            </h2>
          </div>

          <FaqAccordion items={FORMULA_FAQS} />
        </div>
      </section>

      {/* 7. REVIEWS SECTION (CLEARLY LABELED PENDING PLACEHOLDERS) */}
      <section
        aria-labelledby="reviews-heading"
        className="py-16 sm:py-20 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Customer Feedback
            </p>
            <h2
              id="reviews-heading"
              className="font-display font-bold uppercase text-[34px] sm:text-[44px] leading-[1.02] text-[#F5F7FA]"
            >
              Reviews — Pending Product Launch
            </h2>
            <p className="text-[17px] leading-[1.7] text-[#C2CDD8]">
              No verified customer reviews exist yet because KINETIQ is an unpublished concept. The
              slots below are labeled layout placeholders only.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEW_PLACEHOLDERS.map((item) => (
              <article
                key={item.slot}
                className="bg-[#151C25] border border-dashed border-white/20 rounded-xl p-7 space-y-3"
              >
                <p className="text-[15px] font-mono font-medium text-[#5CB8FF]">{item.slot}</p>
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">{item.heading}</h3>
                <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">{item.note}</p>
                <p className="pt-2 text-[15px] text-[#C2CDD8] border-t border-white/10">
                  Rating: Pending Launch
                </p>
              </article>
            ))}
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-[#151C25] border border-white/10 rounded-xl p-7">
            <div className="space-y-1">
              <h3 className="text-[20px] font-bold text-[#F5F7FA]">
                Interested in updates or media specifications?
              </h3>
              <p className="text-[16px] text-[#C2CDD8]">
                Review company disclosures or compose a draft inquiry on the Company page.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/company')}
              className="inline-flex items-center justify-center gap-2 bg-[#39A9FF] hover:bg-[#5BB9FF] text-white font-semibold text-[16px] px-7 py-3.5 rounded-lg transition-colors duration-150 min-h-[48px] cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span>Go to Company Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
