import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Copy,
} from 'lucide-react';
import {
  ACTION_CHECKLISTS,
  BRIEFING_SUMMARY,
  FINAL_AUDIT,
  GAP_QUESTIONS,
  MEASUREMENT_PLAN,
  MESSAGING_STRATEGY,
  OFFER_VARIANTS,
  OfferVariantId,
  PAGE_ARCHITECTURE,
  SEO_PLAN,
  STRATEGIC_DIAGNOSIS,
  UX_DIRECTION,
} from '../data/strategyData';

interface StrategicDossierViewProps {
  onBackToPreview: (variant?: OfferVariantId) => void;
}

type DossierTab =
  | 'diagnostico'
  | 'mensagem'
  | 'estrutura-copy'
  | 'ux-ui'
  | 'seo'
  | 'mensuracao'
  | 'auditoria';

const TABS: { id: DossierTab; label: string }[] = [
  { id: 'diagnostico', label: '3. Diagnóstico' },
  { id: 'mensagem', label: '4. Mensagem' },
  { id: 'estrutura-copy', label: '5–6. Estrutura e Copy' },
  { id: 'ux-ui', label: '7. UX e Visual' },
  { id: 'seo', label: '8. SEO e IA' },
  { id: 'mensuracao', label: '9. Mensuração' },
  { id: 'auditoria', label: '10. Auditoria Final' },
];

export default function StrategicDossierView({
  onBackToPreview,
}: StrategicDossierViewProps) {
  const [activeTab, setActiveTab] = useState<DossierTab>('diagnostico');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleChecked = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = (id: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="bg-[#FAF8F4] text-[#132238]">
      {/* DOSSIER INTRO HEADER */}
      <section className="border-b border-[#E5DDD0] bg-[#132238] text-[#FAF8F4]">
        <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
          <button
            type="button"
            onClick={() => onBackToPreview()}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#D2C4AE] transition-colors hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar para a prévia interativa da Landing Page</span>
          </button>

          <h1 className="mt-5 font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl">
            Dossiê Estratégico de Conversão, Copy, UX, SEO e Ética OAB
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#D0D7E2] sm:text-base">
            Almeida &amp; Cardoso Advogados Associados (Campinas/SP) · Planejamento completo
            das Seções 3 a 10, estritamente aderente ao Código de Ética da OAB e ao Provimento
            205/2021, sem dados inventados e com todas as pendências sinalizadas para validação
            das sócias.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onBackToPreview('pacto')}
              className="rounded-md bg-[#FAF8F4] px-4 py-2 text-xs font-medium text-[#132238] transition-colors hover:bg-[#EDE7DC] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver protótipo · LP 1 Pacto Antenupcial
            </button>
            <button
              type="button"
              onClick={() => onBackToPreview('divorcio')}
              className="rounded-md border border-white/25 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver protótipo · LP 2 Divórcio Consensual
            </button>
          </div>
        </div>
      </section>

      {/* SECTION NAVIGATION BAR */}
      <div className="border-b border-[#E5DDD0] bg-[#F3EFE7]">
        <div className="mx-auto max-w-[1200px] overflow-x-auto px-6 py-3">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Seções do dossiê">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#132238] text-[#FAF8F4]'
                      : 'text-[#364559] hover:bg-[#E7DFD2] hover:text-[#132238]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
        {/* TAB 3: DIAGNÓSTICO */}
        {activeTab === 'diagnostico' && (
          <div className="space-y-16">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#132238]">
                3A. Resumo do briefing
              </h2>
              <p className="mt-2 text-sm text-[#4A596E]">
                Síntese factual exclusiva das informações fornecidas na chamada de briefing, sem
                suposições.
              </p>

              <div className="mt-6 divide-y divide-[#E5DDD0] border-y border-[#E5DDD0]">
                {BRIEFING_SUMMARY.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-2 py-4 md:grid-cols-12 md:gap-6"
                  >
                    <div className="text-xs font-semibold text-[#6E583B] md:col-span-3">
                      {item.label}
                    </div>
                    <div className="text-sm leading-relaxed text-[#2C3A4F] md:col-span-9">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#132238]">
                3B. Lacunas e perguntas essenciais de esclarecimento
              </h2>
              <p className="mt-2 text-sm text-[#4A596E]">
                Apenas perguntas que alteram diretamente estratégia, escopo, credibilidade ou
                conformidade OAB. Marque os itens conforme forem validados com as sócias.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
                {GAP_QUESTIONS.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-lg border border-[#E5DDD0] bg-white p-6"
                  >
                    <h3 className="font-serif text-xl font-semibold text-[#132238]">
                      {group.category}
                    </h3>
                    <div className="mt-4 space-y-4">
                      {group.questions.map((q) => {
                        const done = !!checkedItems[q.id];
                        return (
                          <label
                            key={q.id}
                            className="flex items-start gap-3 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={() => toggleChecked(q.id)}
                              className="mt-1 h-4 w-4 rounded border-[#8C7350] text-[#132238]"
                            />
                            <div className="text-sm">
                              <p
                                className={`font-medium leading-snug ${
                                  done
                                    ? 'line-through text-[#7E8A9B]'
                                    : 'text-[#132238]'
                                }`}
                              >
                                {q.text}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-[#556377]">
                                Por que importa: {q.impact}
                              </p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#132238]">
                3C. Diagnóstico estratégico
              </h2>
              <div className="mt-6 space-y-4">
                {STRATEGIC_DIAGNOSIS.map((item) => (
                  <div
                    key={item.dimension}
                    className="rounded-lg border border-[#E5DDD0] bg-white p-6"
                  >
                    <h3 className="font-serif text-xl font-semibold text-[#132238]">
                      {item.dimension}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#364559]">
                      {item.analysis}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ESTRATÉGIA DE MENSAGEM */}
        {activeTab === 'mensagem' && (
          <div className="space-y-12">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#132238]">
                4. Estratégia de mensagem
              </h2>
              <p className="mt-2 text-sm text-[#4A596E]">
                Construída sob medida para equilibrar credibilidade jurídica, tom acolhedor e
                conformidade com o Provimento 205/2021 da OAB.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Proposta de valor
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#2C3A4F]">
                  {MESSAGING_STRATEGY.valueProposition}
                </p>
              </div>
              <div className="rounded-lg border border-[#E5DDD0] bg-[#F3EFE7] p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Promessa principal (sem exageros)
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#2C3A4F]">
                  {MESSAGING_STRATEGY.corePromise}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Diferenciais comprovados no briefing
                </h3>
                <ul className="mt-4 space-y-3 border-t border-[#E5DDD0] pt-4 text-sm leading-relaxed text-[#364559]">
                  {MESSAGING_STRATEGY.differentiators.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6E583B]" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Mensagens de apoio &amp; Tom de voz
                </h3>
                <ul className="mt-4 space-y-3 border-t border-[#E5DDD0] pt-4 text-sm leading-relaxed text-[#364559]">
                  {MESSAGING_STRATEGY.supportingMessages.map((m) => (
                    <li key={m} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8C7350]" aria-hidden="true" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-[#E5DDD0] pt-4">
                  <p className="text-xs font-semibold text-[#6E583B]">Características de voz</p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#4A596E]">
                    {MESSAGING_STRATEGY.toneOfVoice.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Vocabulário do público
                </h3>
                <div className="mt-4">
                  <p className="text-xs font-semibold text-[#6E583B]">
                    Confirmado no briefing
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#2C3A4F]">
                    {MESSAGING_STRATEGY.vocabulary.confirmedFromBrief.join(' · ')}
                  </p>
                </div>
                <div className="mt-5 border-t border-[#E5DDD0] pt-4">
                  <p className="text-xs font-semibold text-[#6E583B]">
                    Hipóteses a validar em Search Console e conversas reais
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#4A596E]">
                    {MESSAGING_STRATEGY.vocabulary.hypothesesToValidate.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Opções de CTA principal e recomendação sobre CTA secundário
                </h3>
                <ul className="mt-4 space-y-3">
                  {MESSAGING_STRATEGY.primaryCtaOptions.map((cta) => (
                    <li key={cta.text} className="border-b border-[#EFEAE0] pb-3 last:border-0 last:pb-0">
                      <p className="text-sm font-semibold text-[#132238]">“{cta.text}”</p>
                      <p className="mt-1 text-xs text-[#556377]">{cta.note}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 rounded border border-[#D2C4AE] bg-[#F5EFE4] p-4 text-xs leading-relaxed text-[#4A3A24]">
                  {MESSAGING_STRATEGY.secondaryCtaRecommendation}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5 & 6: ESTRUTURA E ENTREGÁVEIS DE COPY */}
        {activeTab === 'estrutura-copy' && (
          <div className="space-y-14">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#132238]">
                5. Arquitetura da página (seção por seção)
              </h2>
              <p className="mt-2 text-sm text-[#4A596E]">
                Estrutura pensada para conduzir sem pressa nem pressão artificial, ajustada à
                sensibilidade de serviços jurídicos de alto valor e confiança.
              </p>

              <div className="mt-6 overflow-x-auto rounded-lg border border-[#E5DDD0] bg-white">
                <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5DDD0] bg-[#F3EFE7] text-xs font-semibold text-[#4A596E]">
                      <th className="px-4 py-3.5">Seção</th>
                      <th className="px-4 py-3.5">Objetivo estratégico</th>
                      <th className="px-4 py-3.5">Conteúdo essencial</th>
                      <th className="px-4 py-3.5">Prova / Material</th>
                      <th className="px-4 py-3.5">CTA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5DDD0] text-xs leading-relaxed text-[#2C3A4F]">
                    {PAGE_ARCHITECTURE.map((row) => (
                      <tr key={row.order}>
                        <td className="px-4 py-4 font-medium text-[#132238] whitespace-nowrap align-top">
                          <span className="font-mono text-[#8C7350] mr-1.5 tabular-nums">{row.order}</span>
                          {row.section}
                        </td>
                        <td className="px-4 py-4 align-top">{row.objective}</td>
                        <td className="px-4 py-4 align-top">{row.essentialContent}</td>
                        <td className="px-4 py-4 align-top">{row.proofRequired}</td>
                        <td className="px-4 py-4 align-top">{row.cta}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#132238]">
                6. Opções de títulos, subtítulos e recomendação (ambas as LPs)
              </h2>
              <p className="mt-2 text-sm text-[#4A596E]">
                Você pode testar todas as combinações ao vivo na prévia da Landing Page ou copiar
                abaixo para revisão com as sócias.
              </p>

              <div className="mt-8 space-y-10">
                {(['pacto', 'divorcio'] as OfferVariantId[]).map((id) => {
                  const offer = OFFER_VARIANTS[id];
                  return (
                    <div
                      key={id}
                      className="rounded-lg border border-[#E5DDD0] bg-white p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD0] pb-4">
                        <div>
                          <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                            {offer.shortLabel}
                          </h3>
                          <p className="mt-1 text-xs text-[#556377]">
                            {offer.strategicContext}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onBackToPreview(id)}
                          className="text-xs font-medium text-[#132238] underline decoration-[#8C7350] underline-offset-4 hover:text-[#6E583B] cursor-pointer"
                        >
                          Visualizar copy completa na prévia
                        </button>
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {offer.headlines.map((opt) => (
                          <div
                            key={opt.id}
                            className={`flex flex-col justify-between rounded-md border p-5 ${
                              opt.recommended
                                ? 'border-[#132238] bg-[#FAF8F4]'
                                : 'border-[#E5DDD0] bg-white'
                            }`}
                          >
                            <div>
                              <p className="text-xs font-semibold text-[#6E583B]">
                                {opt.label}
                              </p>
                              <p className="mt-2 font-serif text-xl font-semibold leading-snug text-[#132238]">
                                {opt.headline}
                              </p>
                              <p className="mt-3 text-xs leading-relaxed text-[#364559]">
                                {opt.subheadline}
                              </p>
                              <p className="mt-4 border-t border-[#E5DDD0] pt-3 text-xs text-[#556377]">
                                <strong>Justificativa:</strong> {opt.rationale}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(opt.id, `${opt.headline}\n\n${opt.subheadline}`)
                              }
                              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#132238] hover:text-[#6E583B] cursor-pointer"
                            >
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {copiedId === opt.id ? 'Copiado' : 'Copiar título e subtítulo'}
                              </span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: UX/UI */}
        {activeTab === 'ux-ui' && (
          <div className="space-y-10">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#132238]">
                7. Direção visual e experiência do usuário
              </h2>
              <p className="mt-2 text-sm text-[#4A596E]">
                Identidade baseada nas cores já informadas pelo escritório (azul-marinho e areia,
                monograma A&amp;C e fotos reais das sócias), priorizando carregamento mobile rápido e
                acessibilidade.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Hierarquia da primeira dobra
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#364559]">
                  {UX_DIRECTION.aboveTheFoldHierarchy.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Materiais visuais recomendados
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#364559]">
                  {UX_DIRECTION.visualElementsToUse.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6E583B]" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#E5DDD0] bg-[#F3EFE7] p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  O que evitar explicitamente
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#364559]">
                  {UX_DIRECTION.elementsToAvoid.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8E2A2A]" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Mobile, performance e acessibilidade (WCAG AA)
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#364559]">
                  {[...UX_DIRECTION.mobileAndPerformance, ...UX_DIRECTION.accessibility].map(
                    (line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8C7350]" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
              <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                Redução de fricção + filtro inteligente contra curiosos
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#364559]">
                {UX_DIRECTION.frictionAndLeadQuality.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6E583B]" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 8: SEO E DESCOBERTA */}
        {activeTab === 'seo' && (
          <div className="space-y-10">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#132238]">
                8. SEO local e descoberta em mecanismos de busca e IA
              </h2>
              <p className="mt-3 rounded-lg border border-[#D2C4AE] bg-[#F5EFE4] p-4 text-sm leading-relaxed text-[#4A3A24]">
                {SEO_PLAN.disclaimer}
              </p>
            </div>

            <div className="rounded-lg border border-[#C69C6D] bg-white p-7">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#8E521B]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                    {SEO_PLAN.criticalNapAlert.issue}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#364559]">
                    {SEO_PLAN.criticalNapAlert.details}
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#132238]">
                    Ação imediata: {SEO_PLAN.criticalNapAlert.action}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {SEO_PLAN.pages.map((p) => (
                <div key={p.page} className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                  <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                    {p.page}
                  </h3>
                  <dl className="mt-4 space-y-4 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-[#6E583B]">Intenção de busca</dt>
                      <dd className="mt-1 text-[#364559]">{p.searchIntent}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#6E583B]">
                        Palavras-chave (hipótese)
                      </dt>
                      <dd className="mt-1 text-[#364559]">{p.keywordHypothesis}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#6E583B]">Title SEO sugerido</dt>
                      <dd className="mt-1 font-mono text-xs text-[#132238] bg-[#FAF8F4] p-2.5 rounded border border-[#E5DDD0]">
                        {p.seoTitle}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#6E583B]">
                        Meta descrição sugerida
                      </dt>
                      <dd className="mt-1 font-mono text-xs text-[#132238] bg-[#FAF8F4] p-2.5 rounded border border-[#E5DDD0]">
                        {p.metaDescription}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#6E583B]">Estrutura de headings</dt>
                      <dd className="mt-1.5 space-y-1 text-xs text-[#425268]">
                        {p.headings.map((h) => (
                          <div key={h}>{h}</div>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Perguntas que o conteúdo precisa responder
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#364559]">
                  {SEO_PLAN.questionsForSearchAndAi.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Páginas complementares e arquitetura interna
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#364559]">
                  {SEO_PLAN.complementaryPages.map((cp) => (
                    <li key={cp}>{cp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: MENSURAÇÃO E OTIMIZAÇÃO */}
        {activeTab === 'mensuracao' && (
          <div className="space-y-10">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#132238]">
                9. Plano inicial de mensuração e otimização (CRO)
              </h2>
              <p className="mt-2 text-sm text-[#364559]">
                <strong>Objetivo principal:</strong> {MEASUREMENT_PLAN.mainGoal}
              </p>
            </div>

            <div className="rounded-lg border border-[#E5DDD0] bg-[#F3EFE7] p-7">
              <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                Pré-requisitos técnicos antes de investir em Google Ads (R$ 1.500/mês)
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#2C3A4F]">
                {MEASUREMENT_PLAN.setupPrerequisites.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6E583B]" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-x-auto rounded-lg border border-[#E5DDD0] bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5DDD0] bg-[#F3EFE7] text-xs font-semibold text-[#4A596E]">
                    <th className="px-5 py-3.5">Evento GA4 / GTM</th>
                    <th className="px-5 py-3.5">Gatilho</th>
                    <th className="px-5 py-3.5">Parâmetros recomendados</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DDD0] text-xs text-[#2C3A4F]">
                  {MEASUREMENT_PLAN.events.map((ev) => (
                    <tr key={ev.event}>
                      <td className="px-5 py-4 font-mono font-medium text-[#132238]">{ev.event}</td>
                      <td className="px-5 py-4">{ev.trigger}</td>
                      <td className="px-5 py-4 font-mono text-[#556377]">{ev.parameters}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Métricas por etapa e canal
                </h3>
                <ul className="mt-4 space-y-4">
                  {MEASUREMENT_PLAN.metricsByChannel.map((m) => (
                    <li key={m.metric} className="border-b border-[#EFEAE0] pb-3 last:border-0 last:pb-0">
                      <p className="text-sm font-semibold text-[#132238]">{m.metric}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A596E]">{m.usage}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#E5DDD0] bg-white p-7">
                <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                  Propostas de teste A/B (1 variável por teste)
                </h3>
                <div className="mt-4 space-y-5">
                  {MEASUREMENT_PLAN.abTests.map((t) => (
                    <div key={t.id} className="border-b border-[#EFEAE0] pb-4 last:border-0 last:pb-0">
                      <p className="font-mono text-xs font-medium text-[#8C7350]">{t.id}</p>
                      <p className="mt-1 text-sm font-semibold text-[#132238]">{t.variable}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#364559]">{t.hypothesis}</p>
                      <p className="mt-1.5 text-xs text-[#556377]">
                        <strong>Critério estatístico:</strong> {t.condition}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: AUDITORIA FINAL */}
        {activeTab === 'auditoria' && (
          <div className="space-y-12">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#132238]">
                10. Verificação final e lista de ações antes da publicação
              </h2>
              <p className="mt-2 text-sm text-[#4A596E]">
                Auditoria objetiva dos 11 critérios obrigatórios e pendências concretas para a
                reunião de validação com a Dra. Helena Almeida e a Dra. Marina Cardoso.
              </p>

              <div className="mt-6 divide-y divide-[#E5DDD0] rounded-lg border border-[#E5DDD0] bg-white">
                {FINAL_AUDIT.map((item) => (
                  <div
                    key={item.criterion}
                    className="grid grid-cols-1 gap-2 px-6 py-4 md:grid-cols-12 md:gap-6"
                  >
                    <div className="text-sm font-medium text-[#132238] md:col-span-4">
                      {item.criterion}
                    </div>
                    <div className="text-xs font-semibold text-[#6E583B] md:col-span-2">
                      {item.status}
                    </div>
                    <div className="text-xs leading-relaxed text-[#425268] md:col-span-6">
                      {item.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {[
                {
                  key: 'provide',
                  title: '1. Informações que o escritório precisa fornecer',
                  items: ACTION_CHECKLISTS.userMustProvide,
                },
                {
                  key: 'proofs',
                  title: '2. Provas e materiais a reunir',
                  items: ACTION_CHECKLISTS.proofsToGather,
                },
                {
                  key: 'decisions',
                  title: '3. Decisões necessárias antes da publicação',
                  items: ACTION_CHECKLISTS.decisionsBeforeLaunch,
                },
                {
                  key: 'tests',
                  title: '4. Testes prioritários após o lançamento',
                  items: ACTION_CHECKLISTS.priorityTestsAfterLaunch,
                },
              ].map((block) => (
                <div
                  key={block.key}
                  className="rounded-lg border border-[#E5DDD0] bg-white p-7"
                >
                  <h3 className="font-serif text-2xl font-semibold text-[#132238]">
                    {block.title}
                  </h3>
                  <div className="mt-5 space-y-3.5">
                    {block.items.map((text, idx) => {
                      const checkId = `${block.key}-${idx}`;
                      const checked = !!checkedItems[checkId];
                      return (
                        <label
                          key={checkId}
                          className="flex items-start gap-3 text-sm leading-relaxed cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleChecked(checkId)}
                            className="mt-1 h-4 w-4 rounded border-[#8C7350] text-[#132238]"
                          />
                          <span
                            className={
                              checked ? 'line-through text-[#7E8A9B]' : 'text-[#2C3A4F]'
                            }
                          >
                            {text}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
