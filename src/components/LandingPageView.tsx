import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  FileText,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import {
  OFFER_VARIANTS,
  OFFICE_IMAGES,
  OfferVariantId,
  VERIFIED_CREDIBILITY,
} from '../data/strategyData';

interface LandingPageViewProps {
  variant: OfferVariantId;
  onChangeVariant: (variant: OfferVariantId) => void;
  reviewMode: boolean;
  onToggleReviewMode: () => void;
  onOpenDossier: (sectionId?: string) => void;
}

interface FormState {
  fullName: string;
  contact: string;
  demand: string;
  modality: 'presencial' | 'online';
  origin: string;
  context: string;
  privacyAccepted: boolean;
}

function ResilientImage({
  src,
  alt,
  className,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFEAE0] text-[#132238] p-8 text-center ${className ?? ''}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-serif text-3xl tracking-tight">A&amp;C</span>
        <span className="mt-2 text-sm text-[#4A596E]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function ReviewMarker({ text }: { text: string }) {
  return (
    <p className="mt-3 rounded border border-[#D2C4AE] bg-[#F5EFE4] px-3.5 py-2.5 text-xs leading-relaxed text-[#5C472C]">
      <span className="font-semibold text-[#132238]">Nota de revisão das sócias: </span>
      {text}
    </p>
  );
}

export default function LandingPageView({
  variant,
  onChangeVariant,
  reviewMode,
  onToggleReviewMode,
  onOpenDossier,
}: LandingPageViewProps) {
  const content = OFFER_VARIANTS[variant];
  const [selectedHeadlineIdx, setSelectedHeadlineIdx] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [formState, setFormState] = useState<FormState>({
    fullName: '',
    contact: '',
    demand: variant === 'pacto' ? 'Pacto antenupcial / Regime de bens' : 'Divórcio consensual',
    modality: 'presencial',
    origin: '',
    context: '',
    privacyAccepted: false,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedHeadlineIdx(0);
    setOpenFaqIndex(0);
    setSubmitted(false);
    setFormErrors({});
    setFormState((prev) => ({
      ...prev,
      demand:
        variant === 'pacto'
          ? 'Pacto antenupcial / Regime de bens'
          : 'Divórcio consensual',
    }));
  }, [variant]);

  const utmSummary = useMemo(() => {
    if (typeof window === 'undefined') return 'direto (sem parâmetros UTM)';
    const params = new URLSearchParams(window.location.search);
    const source = params.get('utm_source');
    const medium = params.get('utm_medium');
    const campaign = params.get('utm_campaign');
    if (!source && !medium && !campaign) return 'direto (UTM pronto para captura automática)';
    return [source, medium, campaign].filter(Boolean).join(' / ');
  }, []);

  const activeHeadline = content.headlines[selectedHeadlineIdx] ?? content.headlines[0];

  const handleScrollToForm = () => {
    const el = document.getElementById('agendamento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<keyof FormState, string>> = {};

    if (formState.fullName.trim().length < 3) {
      errors.fullName = 'Informe seu nome completo para que a equipe identifique o atendimento.';
    }

    const cleanedContact = formState.contact.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedContact);
    const digitsCount = cleanedContact.replace(/\D/g, '').length;
    if (!looksLikeEmail && digitsCount < 10) {
      errors.contact = 'Informe um número de WhatsApp com DDD ou um e-mail válido.';
    }

    if (!formState.origin) {
      errors.origin = 'Selecione como conheceu o escritório (essencial para nossa organização).';
    }

    if (!formState.privacyAccepted) {
      errors.privacyAccepted =
        'Confirme ciência do tratamento sigiloso dos dados para envio da solicitação.';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-[#FAF8F4] text-[#132238]">
      {/* HERO SECTION */}
      <section className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-[#6E583B]">{content.eyebrow}</p>

            <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-[#132238]">
              {activeHeadline.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#364559] sm:text-lg">
              {activeHeadline.subheadline}
            </p>

            <div className="mt-8 flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={handleScrollToForm}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-[#132238] px-7 py-3.5 text-sm font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#1D3251] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{content.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-[#556377]">{content.ctaMicrocopy}</p>
            </div>

            <div className="mt-10 border-t border-[#E5DDD0] pt-5">
              <p className="text-xs leading-relaxed text-[#4A596E]">
                {content.heroProofLine}
              </p>
              {reviewMode && (
                <ReviewMarker
                  text={`Testando ${activeHeadline.label}: ${activeHeadline.rationale}`}
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-lg border border-[#E5DDD0] bg-[#F3EFE7]">
              <ResilientImage
                src={OFFICE_IMAGES.hero}
                alt="Sala de atendimento acolhedora em madeira clara, paredes em tom areia e poltronas azul-marinho com luz natural"
                fallbackTitle="Almeida & Cardoso · Cambuí, Campinas"
                className="h-full min-h-[300px] w-full object-cover lg:min-h-[440px]"
              />
            </div>
            {reviewMode && (
              <ReviewMarker text="[IMAGEM ILUSTRATIVA DE PROTÓTIPO — SUBSTITUIR POR FOTO REAL DO ESCRITÓRIO NO CAMBUÍ OU FOTO PROFISSIONAL DAS SÓCIAS JÁ DISPONÍVEL]" />
            )}
          </div>
        </div>
      </section>

      {/* BELOW-HERO REVIEW & ARCHITECTURE TOOLBAR (Not in Header — respects Top Bar Contract) */}
      <section
        aria-label="Controles do protótipo e modo de revisão"
        className="border-y border-[#E5DDD0] bg-[#F3EFE7]"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-[#556377]">
              Arquitetura recomendada (2 páginas dedicadas):
            </span>
            <div className="inline-flex rounded-md bg-[#E7DFD2] p-1">
              <button
                type="button"
                onClick={() => onChangeVariant('pacto')}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  variant === 'pacto'
                    ? 'bg-[#132238] text-[#FAF8F4]'
                    : 'text-[#364559] hover:text-[#132238]'
                }`}
              >
                LP 1 · Pacto Antenupcial
              </button>
              <button
                type="button"
                onClick={() => onChangeVariant('divorcio')}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  variant === 'divorcio'
                    ? 'bg-[#132238] text-[#FAF8F4]'
                    : 'text-[#364559] hover:text-[#132238]'
                }`}
              >
                LP 2 · Divórcio Consensual
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 rounded-md bg-[#E7DFD2] p-1">
              {content.headlines.map((option, idx) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedHeadlineIdx(idx)}
                  className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedHeadlineIdx === idx
                      ? 'bg-[#FAF8F4] text-[#132238] shadow-xs'
                      : 'text-[#4A596E] hover:text-[#132238]'
                  }`}
                >
                  Título {idx + 1}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleReviewMode}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                reviewMode
                  ? 'border-[#132238] bg-[#132238] text-[#FAF8F4]'
                  : 'border-[#C9B99F] bg-[#FAF8F4] text-[#132238] hover:bg-[#EFEAE0]'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{reviewMode ? 'Modo Revisão OAB: Ativo' : 'Ativar Modo Revisão OAB'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenDossier()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#132238] underline decoration-[#8C7350] underline-offset-4 hover:text-[#6E583B] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Abrir Dossiê CRO completo</span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: IDENTIFICAÇÃO DO PROBLEMA / SITUAÇÃO */}
      <section id="atuacao" className="mx-auto max-w-[1200px] px-6 py-20 lg:py-24">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-[#132238] sm:text-4xl">
            {content.problemSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#425268]">
            {content.problemSection.lead}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#E5DDD0] pt-10 md:grid-cols-3">
          {content.problemSection.situations.map((item, idx) => (
            <div key={item.title} className="flex flex-col">
              <span className="font-mono text-xs text-[#8C7350] tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#132238]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#425268]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: APRESENTAÇÃO DA SOLUÇÃO */}
      <section className="border-y border-[#E5DDD0] bg-[#F3EFE7] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-10 px-6 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-lg border border-[#E5DDD0] bg-[#FAF8F4]">
              <ResilientImage
                src={content.solutionSection.imageSrc}
                alt={content.solutionSection.imageAlt}
                fallbackTitle="Atendimento consultivo e reservado"
                className="h-full min-h-[280px] w-full object-cover"
              />
            </div>
            {reviewMode && <ReviewMarker text={content.solutionSection.imagePendingNote} />}
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#132238] sm:text-4xl">
              {content.solutionSection.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#364559]">
              {content.solutionSection.body}
            </p>

            <div className="mt-7 border-t border-[#DED4C4] pt-6">
              <p className="text-xs font-semibold text-[#6E583B]">
                O que acontece após o seu contato
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#364559]">
                {content.solutionSection.afterClick}
              </p>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={handleScrollToForm}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#132238] underline decoration-[#8C7350] underline-offset-4 transition-colors hover:text-[#6E583B] cursor-pointer"
              >
                <span>Ir para o formulário de agendamento</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: COMO FUNCIONA (4 ETAPAS) */}
      <section id="processo" className="mx-auto max-w-[1200px] px-6 py-20 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-[#132238] sm:text-4xl">
            {content.processSection.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#425268]">
            {content.processSection.subtitle}
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#E5DDD0] border-y border-[#E5DDD0]">
          {content.processSection.steps.map((step) => (
            <div
              key={step.number}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-2">
                <span className="font-mono text-sm font-medium text-[#8C7350] tabular-nums">
                  Etapa {step.number}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  {step.title}
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-sm leading-relaxed text-[#364559]">
                  {step.description}
                </p>
                {reviewMode && step.pendingNote && <ReviewMarker text={step.pendingNote} />}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: ENTREGÁVEIS E BENEFÍCIOS + ADEQUAÇÃO */}
      <section className="border-y border-[#E5DDD0] bg-[#FAF8F4] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#132238] sm:text-4xl">
              {content.deliverablesSection.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#425268]">
              {content.deliverablesSection.subtitle}
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-lg border border-[#E5DDD0] bg-white">
            <div className="hidden grid-cols-12 border-b border-[#E5DDD0] bg-[#F3EFE7] px-6 py-3.5 text-xs font-semibold text-[#556377] md:grid">
              <div className="col-span-5">O que está incluído no serviço</div>
              <div className="col-span-7">Como esse item apoia sua decisão</div>
            </div>
            <div className="divide-y divide-[#E5DDD0]">
              {content.deliverablesSection.items.map((row) => (
                <div
                  key={row.deliverable}
                  className="grid grid-cols-1 gap-3 px-6 py-5 md:grid-cols-12 md:gap-8"
                >
                  <div className="font-medium text-sm text-[#132238] md:col-span-5">
                    {row.deliverable}
                  </div>
                  <div className="text-sm leading-relaxed text-[#425268] md:col-span-7">
                    {row.realisticBenefit}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PARA QUEM É / PARA QUEM NÃO É */}
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="rounded-lg border border-[#E5DDD0] bg-[#F3EFE7] p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                {content.fitSection.heading}
              </h3>
              <ul className="mt-6 space-y-4">
                {content.fitSection.forWhom.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#2C3A4F]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6E583B]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#E5DDD0] bg-white p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                Para quem este atendimento não é indicado
              </h3>
              <ul className="mt-6 space-y-4">
                {content.fitSection.notForWhom.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#4A596E]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8C7350]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: QUEM CONDUZ O ATENDIMENTO & PROVAS VERIFICÁVEIS */}
      <section id="escritorio" className="bg-[#132238] py-20 text-[#FAF8F4] lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-lg border border-white/15 bg-[#1D3251]">
                <ResilientImage
                  src={OFFICE_IMAGES.partners}
                  alt="Retrato editorial ilustrativo representando as duas advogadas sócias em ambiente de escritório"
                  fallbackTitle="Dra. Helena Almeida e Dra. Marina Cardoso"
                  className="h-full min-h-[300px] w-full object-cover"
                />
              </div>
              {reviewMode && (
                <p className="mt-3 rounded border border-[#8C7350]/50 bg-[#1D3251] px-3.5 py-2.5 text-xs leading-relaxed text-[#E5DDD0]">
                  <span className="font-semibold text-white">Pendência visual: </span>
                  [SUBSTITUIR ESTA IMAGEM ILUSTRATIVA PELAS FOTOS PROFISSIONAIS REAIS DA DRA. HELENA ALMEIDA E DA DRA. MARINA CARDOSO, JÁ DISPONÍVEIS NO ESCRITÓRIO].
                </p>
              )}
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-[#D2C4AE] tracking-wide">
                Almeida &amp; Cardoso Advogados Associados · Cambuí, Campinas
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Atendimento direto com as sócias, guiado por técnica, discrição e diálogo
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#D8DEE6]">
                Fundado há 6 anos em Campinas, o escritório atua em Direito Cível com ênfase em
                Direito de Família — unindo a experiência da Dra. Helena Almeida (12 anos de OAB) e
                da Dra. Marina Cardoso (8 anos de OAB). Nosso trabalho prioriza soluções
                consensuais, clareza na explicação de cada passo e atenção especial a famílias e
                casais que possuem empresas ou patrimônio estruturado.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-2">
                {VERIFIED_CREDIBILITY.map((cred) => (
                  <div key={cred.context}>
                    <div className="font-serif text-2xl font-semibold text-[#E5D3B3] tabular-nums">
                      {cred.metric}
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">
                      {cred.context}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#C5CFDC]">
                      {cred.detail}
                    </p>
                    {reviewMode && (
                      <p className="mt-2 text-[11px] leading-relaxed text-[#E5D3B3]">
                        {cred.pending}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: OBJEÇÕES E DÚVIDAS REAIS */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 lg:py-24">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-[#132238] sm:text-4xl">
            {content.objectionsSection.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#425268]">
            {content.objectionsSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {content.objectionsSection.items.map((item) => (
            <article
              key={item.objection}
              className="flex flex-col justify-between rounded-lg border border-[#E5DDD0] bg-white p-7"
            >
              <div>
                <h3 className="font-serif text-xl font-semibold leading-snug text-[#132238]">
                  {item.objection}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#364559]">
                  {item.response}
                </p>
              </div>
              {reviewMode && (
                <ReviewMarker text={`Base/Prova necessária: ${item.proofNeeded}`} />
              )}
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 8: FAQ ACORDEÃO */}
      <section id="duvidas" className="border-t border-[#E5DDD0] bg-[#F3EFE7] py-20 lg:py-24">
        <div className="mx-auto max-w-[920px] px-6">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-[#132238] sm:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mt-3 text-base text-[#425268]">
            Informações objetivas sobre o atendimento presencial em Campinas e online.
          </p>

          <div className="mt-10 divide-y divide-[#DDD2C2] border-y border-[#DDD2C2]">
            {content.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl font-semibold text-[#132238]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#6E583B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div id={`faq-panel-${idx}`} className="pt-3 pr-8">
                      <p className="text-sm leading-relaxed text-[#364559]">
                        {faq.answer}
                      </p>
                      {reviewMode && faq.oabNote && <ReviewMarker text={faq.oabNote} />}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9: CTA FINAL + FORMULÁRIO DE TRIAGEM SIGILOSA */}
      <section id="agendamento" className="mx-auto max-w-[1200px] px-6 py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#132238] sm:text-4xl">
              {content.finalCta.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#364559]">
              {content.finalCta.body}
            </p>

            <div className="mt-8 space-y-5 border-t border-[#E5DDD0] pt-6 text-sm text-[#364559]">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#6E583B]" aria-hidden="true" />
                <p>{content.finalCta.afterSubmit}</p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6E583B]" aria-hidden="true" />
                <p>
                  Atendimento presencial no bairro Cambuí (Campinas/SP) e online por
                  videoconferência. Conteúdo informativo em conformidade com o Código de Ética
                  da OAB e o Provimento 205/2021.
                </p>
              </div>
            </div>

            {reviewMode && (
              <ReviewMarker text="Este formulário substitui o link direto para o WhatsApp da Dra. Helena: filtra curiosos, registra a origem (UTM + autodeclaração) e dispara o evento generate_lead no GA4. [CONFIRMAR POLÍTICA DE HONORÁRIOS DA CONSULTA INICIAL E PRIVACIDADE LGPD]." />
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#E5DDD0] bg-white p-7 sm:p-10">
              {submitted ? (
                <div className="py-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F3EFE7] text-[#132238]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-3xl font-semibold text-[#132238]">
                    Solicitação recebida com sigilo
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#364559]">
                    Obrigado, <strong>{formState.fullName}</strong>. Sua solicitação sobre{' '}
                    <strong>{formState.demand}</strong> ({formState.modality === 'presencial' ? 'Presencial — Cambuí, Campinas' : 'Atendimento online'}) foi registrada.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#364559]">
                    <strong>Próximo passo:</strong> nossa equipe retornará pelo contato{' '}
                    <span className="font-medium text-[#132238]">{formState.contact}</span> em até
                    24 horas úteis para confirmar disponibilidade de agenda e orientar sobre as
                    condições da consulta inicial.
                  </p>

                  {reviewMode && (
                    <div className="mt-6 rounded border border-[#D2C4AE] bg-[#F5EFE4] p-4 text-xs text-[#4A3A24]">
                      <p className="font-semibold text-[#132238]">
                        Dados de mensuração capturados (Modo Revisão):
                      </p>
                      <p className="mt-1 font-mono">
                        Evento GA4: generate_lead · LP: {variant} · Origem declarada:{' '}
                        {formState.origin} · UTM: {utmSummary}
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState((prev) => ({
                        ...prev,
                        fullName: '',
                        contact: '',
                        context: '',
                        privacyAccepted: false,
                      }));
                    }}
                    className="mt-6 text-sm font-medium text-[#132238] underline decoration-[#8C7350] underline-offset-4 hover:text-[#6E583B] cursor-pointer"
                  >
                    Enviar nova solicitação de teste
                  </button>
                </div>
              ) : (
                <form onSubmit={validateAndSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                      Solicitar agendamento de consulta
                    </h3>
                    <p className="mt-1 text-xs text-[#556377]">
                      Preenchimento rápido · Todas as informações são tratadas sob sigilo profissional.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-medium text-[#132238]"
                      >
                        Nome completo *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        autoComplete="name"
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder="Como prefere ser chamado(a)"
                        className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#D6CCBC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#132238] placeholder:text-[#7E8A9B]"
                      />
                      {formErrors.fullName && (
                        <p className="mt-1.5 text-xs text-[#8E2A2A]" role="alert">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact"
                        className="block text-xs font-medium text-[#132238]"
                      >
                        WhatsApp com DDD ou e-mail *
                      </label>
                      <input
                        id="contact"
                        type="text"
                        value={formState.contact}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, contact: e.target.value }))
                        }
                        placeholder="(19) 99999-9999 ou seu@email.com"
                        className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#D6CCBC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#132238] placeholder:text-[#7E8A9B]"
                      />
                      {formErrors.contact && (
                        <p className="mt-1.5 text-xs text-[#8E2A2A]" role="alert">
                          {formErrors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demand"
                        className="block text-xs font-medium text-[#132238]"
                      >
                        Assunto principal *
                      </label>
                      <select
                        id="demand"
                        value={formState.demand}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, demand: e.target.value }))
                        }
                        className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#D6CCBC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#132238]"
                      >
                        <option value="Pacto antenupcial / Regime de bens">
                          Pacto antenupcial / Regime de bens
                        </option>
                        <option value="Proteção societária antes do casamento">
                          Proteção societária antes do casamento
                        </option>
                        <option value="Divórcio consensual">Divórcio consensual</option>
                        <option value="União estável ou alteração de regime">
                          União estável ou alteração de regime
                        </option>
                        <option value="Outra orientação em Direito de Família">
                          Outra orientação em Direito de Família
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="origin"
                        className="block text-xs font-medium text-[#132238]"
                      >
                        Como conheceu o escritório? *
                      </label>
                      <select
                        id="origin"
                        value={formState.origin}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, origin: e.target.value }))
                        }
                        className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#D6CCBC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#132238]"
                      >
                        <option value="">Selecione uma opção</option>
                        <option value="Busca no Google">Busca no Google</option>
                        <option value="Instagram">Instagram</option>
                        <option value="Indicação (cliente, cerimonialista ou cartório)">
                          Indicação (cliente, cerimonialista ou cartório)
                        </option>
                        <option value="Artigo ou palestra">Artigo em jornal ou palestra</option>
                        <option value="Outro">Outro</option>
                      </select>
                      {formErrors.origin && (
                        <p className="mt-1.5 text-xs text-[#8E2A2A]" role="alert">
                          {formErrors.origin}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#132238]">
                      Preferência de atendimento
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFormState((prev) => ({ ...prev, modality: 'presencial' }))
                        }
                        className={`min-h-[44px] rounded-md border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                          formState.modality === 'presencial'
                            ? 'border-[#132238] bg-[#132238] text-[#FAF8F4]'
                            : 'border-[#D6CCBC] bg-[#FAF8F4] text-[#364559] hover:border-[#8C7350]'
                        }`}
                      >
                        Presencial · Cambuí, Campinas
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFormState((prev) => ({ ...prev, modality: 'online' }))
                        }
                        className={`min-h-[44px] rounded-md border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                          formState.modality === 'online'
                            ? 'border-[#132238] bg-[#132238] text-[#FAF8F4]'
                            : 'border-[#D6CCBC] bg-[#FAF8F4] text-[#364559] hover:border-[#8C7350]'
                        }`}
                      >
                        Online · Videoconferência
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="context"
                      className="block text-xs font-medium text-[#132238]"
                    >
                      Breve contexto (opcional)
                    </label>
                    <textarea
                      id="context"
                      rows={3}
                      value={formState.context}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, context: e.target.value }))
                      }
                      placeholder="Ex.: data prevista do casamento, se há participação societária ou melhor horário para retorno."
                      className="mt-1.5 w-full rounded-md border border-[#D6CCBC] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#132238] placeholder:text-[#7E8A9B]"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formState.privacyAccepted}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            privacyAccepted: e.target.checked,
                          }))
                        }
                        className="mt-1 h-4 w-4 rounded border-[#8C7350] text-[#132238]"
                      />
                      <span className="text-xs leading-relaxed text-[#4A596E]">
                        Autorizo o uso destas informações exclusivamente para retorno sobre o
                        agendamento da consulta inicial, sob sigilo profissional e conforme a
                        LGPD [INSERIR LINK DA POLÍTICA DE PRIVACIDADE].
                      </span>
                    </label>
                    {formErrors.privacyAccepted && (
                      <p className="mt-1.5 text-xs text-[#8E2A2A]" role="alert">
                        {formErrors.privacyAccepted}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#132238] px-6 py-3.5 text-sm font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#1D3251] cursor-pointer"
                  >
                    <span>{content.finalCta.buttonLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <p className="text-center text-xs text-[#556377]">
                    O envio desta solicitação não gera compromisso de contratação. Retorno em até
                    24 horas úteis.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
