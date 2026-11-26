import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import LandingPageView from './components/LandingPageView';
import StrategicDossierView from './components/StrategicDossierView';
import { OfferVariantId } from './data/strategyData';

type AppView = 'landing' | 'dossier';

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const [variant, setVariant] = useState<OfferVariantId>('pacto');
  const [reviewMode, setReviewMode] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const navigateToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (view !== 'landing') {
      setView('landing');
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openDossier = () => {
    setMobileMenuOpen(false);
    setView('dossier');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToPreview = (targetVariant?: OfferVariantId) => {
    if (targetVariant) {
      setVariant(targetVariant);
    }
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#132238]">
      {/* STRICT 3-ZONE TOP BAR CONTRACT */}
      <header className="sticky top-0 z-40 border-b border-[#E5DDD0] bg-[#FAF8F4]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => backToPreview()}
            className="font-serif text-xl font-semibold tracking-tight text-[#132238] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Almeida &amp; Cardoso
          </button>

          {/* Zone 2: 5 clean single-line text nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#425268]"
          >
            <button
              type="button"
              onClick={() => navigateToSection('atuacao')}
              className="transition-colors hover:text-[#132238] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Atuação
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('processo')}
              className="transition-colors hover:text-[#132238] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Como funciona
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('escritorio')}
              className="transition-colors hover:text-[#132238] whitespace-nowrap shrink-0 cursor-pointer"
            >
              O escritório
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('duvidas')}
              className="transition-colors hover:text-[#132238] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dúvidas
            </button>
            <button
              type="button"
              onClick={openDossier}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'dossier'
                  ? 'text-[#132238] underline decoration-[#8C7350] underline-offset-4'
                  : 'hover:text-[#132238]'
              }`}
            >
              Plano CRO
            </button>
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateToSection('agendamento')}
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#132238] px-4 py-2 text-xs font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#1D3251] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Agendar consulta
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#132238] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E5DDD0] bg-[#FAF8F4] px-6 py-4 md:hidden">
            <div className="flex flex-col space-y-3 text-sm font-medium text-[#132238]">
              <button
                type="button"
                onClick={() => navigateToSection('atuacao')}
                className="min-h-[44px] text-left cursor-pointer"
              >
                Atuação
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('processo')}
                className="min-h-[44px] text-left cursor-pointer"
              >
                Como funciona
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('escritorio')}
                className="min-h-[44px] text-left cursor-pointer"
              >
                O escritório
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('duvidas')}
                className="min-h-[44px] text-left cursor-pointer"
              >
                Dúvidas
              </button>
              <button
                type="button"
                onClick={openDossier}
                className="min-h-[44px] text-left text-[#6E583B] cursor-pointer"
              >
                Plano CRO (Seções 3 a 10)
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('agendamento')}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#132238] px-4 py-2.5 text-sm font-medium text-[#FAF8F4] cursor-pointer"
              >
                Agendar consulta
              </button>
            </div>
          </div>
        )}
      </header>

      {/* MAIN VIEW */}
      <main className="flex-1">
        {view === 'landing' ? (
          <LandingPageView
            variant={variant}
            onChangeVariant={setVariant}
            reviewMode={reviewMode}
            onToggleReviewMode={() => setReviewMode((prev) => !prev)}
            onOpenDossier={openDossier}
          />
        ) : (
          <StrategicDossierView onBackToPreview={backToPreview} />
        )}
      </main>

      {/* QUIET INSTITUTIONAL OAB-COMPLIANT FOOTER */}
      <footer className="border-t border-[#E5DDD0] bg-[#F3EFE7] text-[#364559]">
        <div className="mx-auto max-w-[1200px] px-6 py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#132238] font-serif text-sm font-semibold text-[#132238]">
                  A&amp;C
                </span>
                <span className="font-serif text-lg font-semibold text-[#132238]">
                  Almeida &amp; Cardoso Advogados Associados
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#4A596E]">
                Direito Cível com ênfase em Direito de Família · Bairro Cambuí, Campinas (SP) e
                atendimento online para a Região Metropolitana e demais localidades em divórcios
                consensuais.
              </p>
              {reviewMode && (
                <p className="mt-3 text-xs text-[#6E583B]">
                  [INFORMAÇÃO PENDENTE: INSERIR ENDEREÇO COMPLETO NO CAMBUÍ, TELEFONE UNIFICADO COM
                  O PERFIL DO GOOGLE, HORÁRIO DE ATENDIMENTO E NÚMEROS OAB/SP DAS SÓCIAS]
                </p>
              )}
            </div>

            <div className="md:col-span-4 text-xs leading-relaxed text-[#4A596E]">
              <p className="font-semibold text-[#132238]">Sócias responsáveis</p>
              <p className="mt-2">Dra. Helena Almeida · 12 anos de OAB [INSERIR OAB/SP]</p>
              <p className="mt-1">Dra. Marina Cardoso · 8 anos de OAB [INSERIR OAB/SP]</p>
              <p className="mt-2">Sociedade de Advogados [INSERIR REGISTRO OAB/SP]</p>
            </div>

            <div className="md:col-span-3 text-xs leading-relaxed text-[#4A596E]">
              <p className="font-semibold text-[#132238]">Aviso ético e privacidade</p>
              <p className="mt-2">
                Conteúdo estritamente informativo, elaborado conforme o Código de Ética e
                Disciplina da OAB e o Provimento 205/2021. Nenhuma informação desta página constitui
                promessa de resultado.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#E0D6C6] pt-6 text-xs text-[#556377] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Almeida &amp; Cardoso Advogados Associados · Campinas, SP</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={openDossier}
                className="hover:text-[#132238] cursor-pointer"
              >
                Dossiê Estratégico (CRO &amp; OAB)
              </button>
              <button
                type="button"
                onClick={() => backToPreview('pacto')}
                className="hover:text-[#132238] cursor-pointer"
              >
                LP Pacto Antenupcial
              </button>
              <button
                type="button"
                onClick={() => backToPreview('divorcio')}
                className="hover:text-[#132238] cursor-pointer"
              >
                LP Divórcio Consensual
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
