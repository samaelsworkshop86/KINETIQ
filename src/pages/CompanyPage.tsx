import {useId, useState} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Copy,
  Download,
  FileArchive,
  Mail,
  Newspaper,
} from 'lucide-react';
import {ResponsiveImage} from '../components/ResponsiveImage';
import {AppRoute, NavigateOptions} from '../types/navigation';

interface CompanyPageProps {
  onNavigate: (route: AppRoute, options?: NavigateOptions) => void;
}

type InquiryType = 'General Inquiry' | 'Media & Press' | 'Partnership';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const COMPANY_OVERVIEW_ROWS = [
  {label: 'Brand Name', value: 'KINETIQ (Provisional — pending trademark & domain checks)'},
  {label: 'Legal Entity Name', value: 'Pending owner-supplied registration details'},
  {label: 'Leadership & Team', value: 'Pending owner-supplied biographies'},
  {label: 'Headquarters / Address', value: 'Pending owner-supplied address'},
  {label: 'General Contact Email', value: 'Pending owner-supplied contact email'},
  {label: 'Media & Press Contact', value: 'Pending owner-supplied press email'},
];

export function CompanyPage({onNavigate}: CompanyPageProps) {
  const formId = useId();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('General Inquiry');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<string | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 15) {
      nextErrors.message = 'Please enter a message of at least 15 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedDraft(null);
      return;
    }

    const formatted = [
      `Topic: ${inquiryType}`,
      `From: ${name.trim()} <${email.trim()}>`,
      organization.trim() ? `Organization: ${organization.trim()}` : null,
      `Message:\n${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedDraft(formatted);
    setCopiedDraft(false);
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) {
      return;
    }
    try {
      await navigator.clipboard.writeText(submittedDraft);
      setCopiedDraft(true);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setInquiryType('General Inquiry');
    setOrganization('');
    setMessage('');
    setErrors({});
    setSubmittedDraft(null);
    setCopiedDraft(false);
  };

  const handleDownloadBrief = () => {
    const content = [
      'KINETIQ PERFORMANCE NUTRITION — DRAFT CONCEPT BRIEF',
      'Status: Unpublished Draft Preview (Name provisional pending trademark/domain checks)',
      'Tagline: ENERGY. STRENGTH. ENDURANCE.',
      '',
      'Brand Positioning:',
      'A performance nutrition concept built for active men and women across strength training, sport, and everyday fitness.',
      '',
      'Pending Items:',
      '- Final Supplement Facts & ingredient dosages',
      '- Allergen & caffeine disclosures',
      '- Owner-supplied legal entity, leadership, and contact information',
      '- Finalized media kit assets and press releases',
    ].join('\n');

    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'kinetiq-draft-concept-brief.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* 1. HEADER */}
      <section className="kinetiq-hero-facets border-b border-white/12 py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Company &amp; Disclosures
            </p>
            <h1 className="font-display font-bold uppercase text-[46px] sm:text-[62px] leading-[0.96] text-[#F5F7FA]">
              Mission, Brand Concept &amp; Transparency
            </h1>
            <p className="text-[18px] leading-[1.7] text-[#C2CDD8]">
              KINETIQ is an unpublished performance nutrition brand concept. Corporate registration,
              leadership profiles, and live contact endpoints are awaiting owner-supplied details.
            </p>
          </div>
        </div>
      </section>

      {/* 2. MISSION, BRAND STORY & CONCEPTUAL BRAND IMAGERY (COUPLE BACK-TO-BACK & COUPLE WITH SHAKERS) */}
      <section
        aria-labelledby="mission-heading"
        className="py-16 sm:py-20 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
                Our Mission
              </p>
              <h2
                id="mission-heading"
                className="font-display font-bold uppercase text-[34px] sm:text-[42px] leading-[1.02] text-[#F5F7FA]"
              >
                Clarity First for People Who Train
              </h2>
              <p className="text-[17px] leading-[1.75] text-[#C2CDD8]">
                Our mission is to build straightforward performance nutrition designed for both men
                and women who show up consistently—without bloated claims, disguised formulas, or
                loud gimmicks.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
                Brand Story (Draft Concept)
              </p>
              <h2 className="font-display font-bold uppercase text-[34px] sm:text-[42px] leading-[1.02] text-[#F5F7FA]">
                Pre-Launch Concept Stage
              </h2>
              <p className="text-[17px] leading-[1.75] text-[#C2CDD8]">
                KINETIQ is currently in pre-launch concept development. Rather than inventing a
                fictional founding story, fabricated awards, or unverified partnerships, this space
                is reserved for verified milestones once the product and company structure are
                formally established.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="w-full flex-1 bg-[#090D12] border-b border-white/10 flex items-center justify-center">
                <ResponsiveImage
                  src="/assets/aistudio/07-couple-back-to-back_0aba0eae.jpg"
                  alt="Conceptual brand portrait of an athletic man and woman standing back-to-back with arms crossed in a gym"
                  loading="lazy"
                  fallbackTitle="Shared Training Ethos"
                  className="w-full h-auto max-h-[380px] object-contain"
                />
              </div>
              <figcaption className="p-6 space-y-1.5">
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">
                  Inclusive Brand Direction
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                  Conceptual brand photography illustrating our focus on both men and women in
                  active training environments—not real customers or endorsements.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="w-full flex-1 bg-[#090D12] border-b border-white/10 flex items-center justify-center">
                <ResponsiveImage
                  src="/assets/aistudio/09-couple-with-kinetiq-shakers_0bc94b77.jpg"
                  alt="Conceptual brand image of an athletic man and woman smiling while holding matte black KINETIQ shakers in a gym"
                  loading="lazy"
                  fallbackTitle="Conceptual Shaker Community"
                  className="w-full h-auto max-h-[380px] object-contain"
                />
              </div>
              <figcaption className="p-6 space-y-1.5">
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">
                  Everyday Performance Community Concept
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                  Conceptual visual preview created for the unpublished KINETIQ brand kit.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. COMPANY OVERVIEW (OWNER-SUPPLIED DETAILS PENDING) */}
      <section
        aria-labelledby="overview-heading"
        className="bg-[#0C1118] py-16 sm:py-20 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Organization Record
            </p>
            <h2
              id="overview-heading"
              className="font-display font-bold uppercase text-[34px] sm:text-[42px] leading-[1.02] text-[#F5F7FA]"
            >
              Company Overview
            </h2>
            <p className="text-[17px] leading-[1.7] text-[#C2CDD8]">
              Owner-supplied organizational details are intentionally marked as pending until legal
              formation and official contact channels are finalized.
            </p>
          </div>

          <div className="bg-[#151C25] border border-white/10 rounded-xl divide-y divide-white/10">
            {COMPANY_OVERVIEW_ROWS.map((row) => (
              <div
                key={row.label}
                className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="text-[16px] font-semibold text-[#F5F7FA]">{row.label}</span>
                <span className="text-[16px] text-[#C2CDD8]">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND CONCEPT VISUALS (POWER THROUGH POSTER & SHAKER WITH DUMBBELLS) */}
      <section
        aria-labelledby="brand-kit-visuals-heading"
        className="py-16 sm:py-20 border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Visual Identity Concepts
            </p>
            <h2
              id="brand-kit-visuals-heading"
              className="font-display font-bold uppercase text-[34px] sm:text-[42px] leading-[1.02] text-[#F5F7FA]"
            >
              Conceptual Brand Graphics &amp; Gear
            </h2>
            <p className="text-[17px] leading-[1.7] text-[#C2CDD8]">
              Draft creative assets prepared for internal review. Final campaign visuals and
              trademarked marks remain subject to clearance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="w-full flex-1 bg-[#090D12] border-b border-white/10 flex items-center justify-center p-2 sm:p-4">
                <ResponsiveImage
                  src="/assets/aistudio/08-power-through-poster_a7d45fac.jpg"
                  alt="Conceptual KINETIQ poster graphic reading Power Through, Fuel for What's Next"
                  loading="lazy"
                  fallbackTitle="Power Through Poster Concept"
                  className="w-full h-auto max-h-[420px] object-contain"
                />
              </div>
              <figcaption className="p-6 space-y-1.5">
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">
                  Conceptual Poster Artwork
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                  Draft typographic poster exploration from the brand concept archive.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-[#151C25] border border-white/10 rounded-xl overflow-hidden flex flex-col">
              <div className="w-full flex-1 bg-[#090D12] border-b border-white/10 flex items-center justify-center p-2 sm:p-4">
                <ResponsiveImage
                  src="/assets/aistudio/09-shaker-dumbbells-towel_f75bafab.jpg"
                  alt="Conceptual still-life image of a matte black KINETIQ shaker bottle beside a gym towel and metal dumbbells"
                  loading="lazy"
                  fallbackTitle="Shaker & Gym Equipment Visual"
                  className="w-full h-auto max-h-[420px] object-contain"
                />
              </div>
              <figcaption className="p-6 space-y-1.5">
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">
                  Training Environment Still Life
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                  Conceptual equipment and shaker pairing for press and brand-resource previews.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. CONTACT & MEDIA INQUIRY FORM + MEDIA / PRESS EMPTY STATE */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-[#0C1118] py-16 sm:py-20 border-b border-white/10 scroll-mt-24"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact / Media Inquiry Form */}
          <div className="lg:col-span-7 bg-[#151C25] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
                Contact &amp; Media Inquiries
              </p>
              <h2
                id="contact-heading"
                className="font-display font-bold uppercase text-[32px] sm:text-[38px] leading-[1.02] text-[#F5F7FA]"
              >
                Draft an Inquiry
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                This unpublished draft build runs entirely in your browser without a live backend
                server. Submitting validates your message and formats a preview without transmitting
                data externally.
              </p>
            </div>

            {Object.keys(errors).length > 0 && (
              <div
                role="alert"
                className="bg-[#23151A] border border-[#F87171]/50 rounded-lg p-4 flex items-start gap-3"
              >
                <AlertTriangle className="w-5 h-5 text-[#F87171] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[15px] text-[#FCA5A5]">
                  Please review the highlighted fields below before validating your inquiry draft.
                </p>
              </div>
            )}

            {submittedDraft ? (
              <div
                role="status"
                className="bg-[#0F1B28] border border-[#39A9FF]/50 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#39A9FF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h3 className="text-[18px] font-bold text-[#F5F7FA]">
                      Inquiry Validated (Draft Preview Only — Not Sent)
                    </h3>
                    <p className="text-[16px] leading-[1.6] text-[#C2CDD8]">
                      No backend email service is connected in this unpublished draft build, so your
                      inquiry was not transmitted. You can copy your formatted message below or
                      start a new draft.
                    </p>
                  </div>
                </div>

                <pre className="bg-[#090D12] border border-white/10 rounded-lg p-4 text-[15px] font-mono text-[#E4E9F0] whitespace-pre-wrap overflow-x-auto">
                  {submittedDraft}
                </pre>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 bg-[#39A9FF] hover:bg-[#5BB9FF] text-white font-semibold text-[15px] px-5 py-3 rounded-lg transition-colors min-h-[44px] cursor-pointer"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{copiedDraft ? 'Copied to Clipboard' : 'Copy Draft Text'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center gap-2 bg-[#151C25] hover:bg-[#1E2733] text-[#F5F7FA] border border-white/15 font-semibold text-[15px] px-5 py-3 rounded-lg transition-colors min-h-[44px] cursor-pointer"
                  >
                    Compose Another Draft
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor={`${formId}-name`}
                      className="block text-[16px] font-medium text-[#F5F7FA] mb-2"
                    >
                      Full Name <span className="text-[#39A9FF]">*</span>
                    </label>
                    <input
                      id={`${formId}-name`}
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? `${formId}-name-err` : undefined}
                      placeholder="Your name"
                      className="w-full min-h-[48px] px-4 rounded-lg bg-[#090D12] border border-white/15 text-[#F5F7FA] placeholder:text-[#A8B6C4] text-[16px] focus:border-[#39A9FF] focus:outline-none"
                    />
                    {errors.name && (
                      <p id={`${formId}-name-err`} className="mt-1.5 text-[15px] text-[#FCA5A5]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-email`}
                      className="block text-[16px] font-medium text-[#F5F7FA] mb-2"
                    >
                      Email Address <span className="text-[#39A9FF]">*</span>
                    </label>
                    <input
                      id={`${formId}-email`}
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? `${formId}-email-err` : undefined}
                      placeholder="you@example.com"
                      className="w-full min-h-[48px] px-4 rounded-lg bg-[#090D12] border border-white/15 text-[#F5F7FA] placeholder:text-[#A8B6C4] text-[16px] focus:border-[#39A9FF] focus:outline-none"
                    />
                    {errors.email && (
                      <p id={`${formId}-email-err`} className="mt-1.5 text-[15px] text-[#FCA5A5]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor={`${formId}-type`}
                      className="block text-[16px] font-medium text-[#F5F7FA] mb-2"
                    >
                      Inquiry Category
                    </label>
                    <select
                      id={`${formId}-type`}
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                      className="w-full min-h-[48px] px-4 rounded-lg bg-[#090D12] border border-white/15 text-[#F5F7FA] text-[16px] focus:border-[#39A9FF] focus:outline-none"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Media & Press">Media &amp; Press</option>
                      <option value="Partnership">Partnership / Distribution</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-org`}
                      className="block text-[16px] font-medium text-[#F5F7FA] mb-2"
                    >
                      Publication / Organization (Optional)
                    </label>
                    <input
                      id={`${formId}-org`}
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Organization name"
                      className="w-full min-h-[48px] px-4 rounded-lg bg-[#090D12] border border-white/15 text-[#F5F7FA] placeholder:text-[#A8B6C4] text-[16px] focus:border-[#39A9FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-message`}
                    className="block text-[16px] font-medium text-[#F5F7FA] mb-2"
                  >
                    Message <span className="text-[#39A9FF]">*</span>
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? `${formId}-message-err` : undefined}
                    placeholder="Share your question or media inquiry details..."
                    className="w-full p-4 rounded-lg bg-[#090D12] border border-white/15 text-[#F5F7FA] placeholder:text-[#A8B6C4] text-[16px] focus:border-[#39A9FF] focus:outline-none"
                  />
                  {errors.message && (
                    <p id={`${formId}-message-err`} className="mt-1.5 text-[15px] text-[#FCA5A5]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#39A9FF] hover:bg-[#5BB9FF] text-white font-semibold text-[16px] px-7 py-3.5 rounded-lg transition-colors min-h-[48px] cursor-pointer"
                >
                  <span>Validate Inquiry Draft</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Press Empty State & Brand Resources */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#151C25] border border-white/10 rounded-xl p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#39A9FF] shrink-0" aria-hidden="true" />
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">Direct Contact Channels</h3>
              </div>
              <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                Official email addresses and mailing details are pending owner confirmation and
                domain setup.
              </p>
              <dl className="pt-2 space-y-2 text-[15px] border-t border-white/10">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#C2CDD8]">General</dt>
                  <dd className="font-mono text-[#F5F7FA]">Pending Domain Setup</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#C2CDD8]">Media / Press</dt>
                  <dd className="font-mono text-[#F5F7FA]">Pending Domain Setup</dd>
                </div>
              </dl>
            </div>

            <div className="bg-[#151C25] border border-white/10 rounded-xl p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-3">
                <Newspaper className="w-5 h-5 text-[#39A9FF] shrink-0" aria-hidden="true" />
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">Press Releases</h3>
              </div>
              <div className="bg-[#0D131B] border border-dashed border-white/15 rounded-lg p-5 space-y-1.5">
                <p className="text-[16px] font-semibold text-[#F5F7FA]">
                  No press releases published yet
                </p>
                <p className="text-[15px] leading-[1.6] text-[#C2CDD8]">
                  Official announcements, launch updates, and newsroom releases will appear here once
                  the brand moves out of draft concept status.
                </p>
              </div>
            </div>

            <div className="bg-[#151C25] border border-white/10 rounded-xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-3">
                <FileArchive className="w-5 h-5 text-[#39A9FF] shrink-0" aria-hidden="true" />
                <h3 className="text-[19px] font-bold text-[#F5F7FA]">
                  Brand Resources &amp; Media Kit
                </h3>
              </div>
              <p className="text-[16px] leading-[1.65] text-[#C2CDD8]">
                Full vector logo packages and packaging photography are pending trademark clearance.
                You can download the plain-text draft concept brief below.
              </p>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleDownloadBrief}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0E141D] hover:bg-[#192331] text-[#F5F7FA] border border-white/15 font-semibold text-[15px] px-5 py-3 rounded-lg transition-colors min-h-[48px] cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#39A9FF]" aria-hidden="true" />
                  <span>Download Draft Concept Brief (.txt)</span>
                </button>
                <p className="text-[15px] text-[#C2CDD8] text-center">
                  Full Media Kit ZIP: Pending Trademark &amp; Packaging Finalization
                </p>
              </div>
            </div>

            <div className="bg-[#151C25] border border-white/10 rounded-xl p-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-[17px] font-bold text-[#F5F7FA]">Product &amp; Formula FAQ</h3>
                <p className="text-[15px] text-[#C2CDD8]">
                  Answers on pending nutrition &amp; labeling.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/formula', {sectionId: 'faq'})}
                className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#5CB8FF] hover:text-[#7CC8FF] transition-colors shrink-0 cursor-pointer py-2"
              >
                <span>Read FAQ</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRIVACY, TERMS, ACCESSIBILITY & LEGAL DISCLOSURES */}
      <section aria-labelledby="legal-heading" className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#5CB8FF]">
              Governance &amp; Policies
            </p>
            <h2
              id="legal-heading"
              className="font-display font-bold uppercase text-[34px] sm:text-[42px] leading-[1.02] text-[#F5F7FA]"
            >
              Privacy, Terms, Accessibility &amp; Disclosures
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article
              id="privacy"
              className="bg-[#151C25] border border-white/10 rounded-xl p-7 space-y-3 scroll-mt-24"
            >
              <h3 className="text-[20px] font-bold text-[#F5F7FA]">Privacy Policy (Draft)</h3>
              <p className="text-[16px] leading-[1.7] text-[#C2CDD8]">
                This unpublished preview does not deploy third-party advertising trackers, analytics
                cookies, or persistent user databases. Text entered into the inquiry preview form
                stays strictly in local browser memory and is cleared on refresh. A full statutory
                privacy policy will be published prior to commercial launch.
              </p>
            </article>

            <article
              id="terms"
              className="bg-[#151C25] border border-white/10 rounded-xl p-7 space-y-3 scroll-mt-24"
            >
              <h3 className="text-[20px] font-bold text-[#F5F7FA]">Terms of Use (Draft)</h3>
              <p className="text-[16px] leading-[1.7] text-[#C2CDD8]">
                All materials on this site represent an unpublished conceptual preview and do not
                constitute an offer for sale, commercial commitment, or finished product
                representation. Commercial terms of sale and subscription policies will be published
                upon official release.
              </p>
            </article>

            <article
              id="accessibility"
              className="bg-[#151C25] border border-white/10 rounded-xl p-7 space-y-3 scroll-mt-24"
            >
              <h3 className="text-[20px] font-bold text-[#F5F7FA]">Accessibility Information</h3>
              <p className="text-[16px] leading-[1.7] text-[#C2CDD8]">
                This interface is engineered for WCAG 2.2 AA alignment where practical, featuring
                semantic landmarks, single-H1 page hierarchy, keyboard navigation, visible focus
                outlines, high text contrast, descriptive alt attributes, and reduced-motion
                compliance. Accessibility feedback channels will be published alongside owner
                contact details.
              </p>
            </article>

            <article
              id="disclosures"
              className="bg-[#151C25] border border-white/10 rounded-xl p-7 space-y-3 scroll-mt-24"
            >
              <h3 className="text-[20px] font-bold text-[#F5F7FA]">
                Legal &amp; Concept Disclosures
              </h3>
              <p className="text-[16px] leading-[1.7] text-[#C2CDD8]">
                The name KINETIQ is provisional pending formal trademark and domain availability
                clearance. Conceptual imagery does not portray real customers or endorsements. No
                nutritional values, health claims, or clinical statements are made in this draft.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
