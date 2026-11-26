export type OfferVariantId = 'pacto' | 'divorcio';

export interface HeadlineOption {
  id: string;
  label: string;
  headline: string;
  subheadline: string;
  recommended?: boolean;
  rationale: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  pendingNote?: string;
}

export interface DeliverableItem {
  deliverable: string;
  realisticBenefit: string;
}

export interface ObjectionItem {
  objection: string;
  response: string;
  proofNeeded: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  oabNote?: string;
}

export interface OfferLandingContent {
  id: OfferVariantId;
  shortLabel: string;
  strategicContext: string;
  eyebrow: string;
  headlines: HeadlineOption[];
  primaryCta: string;
  ctaMicrocopy: string;
  heroProofLine: string;
  problemSection: {
    heading: string;
    lead: string;
    situations: { title: string; detail: string }[];
  };
  solutionSection: {
    heading: string;
    body: string;
    afterClick: string;
    imageSrc: string;
    imageAlt: string;
    imagePendingNote: string;
  };
  processSection: {
    heading: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  deliverablesSection: {
    heading: string;
    subtitle: string;
    items: DeliverableItem[];
  };
  fitSection: {
    heading: string;
    forWhom: string[];
    notForWhom: string[];
  };
  objectionsSection: {
    heading: string;
    subtitle: string;
    items: ObjectionItem[];
  };
  faqs: FaqItem[];
  finalCta: {
    heading: string;
    body: string;
    afterSubmit: string;
    buttonLabel: string;
  };
}

export const OFFICE_IMAGES = {
  hero: '/src/assets/images/hero_cambui_office_1795628367543.jpg',
  partners: '/src/assets/images/partners_editorial_portrait_1795628369709.jpg',
  detail: '/src/assets/images/consultation_calm_detail_1795628368770.jpg',
};

export const VERIFIED_CREDIBILITY = [
  {
    metric: '4,8',
    context: '23 avaliações no Google',
    detail: 'Avaliações públicas no Perfil da Empresa em Campinas (nome e telefone em processo de unificação cadastral).',
    pending: '[INSERIR LINK OFICIAL DO PERFIL UNIFICADO NO GOOGLE E SELECIONAR RELATOS SOBRE ATENDIMENTO SEM EXPOR CASOS]',
  },
  {
    metric: '12 e 8 anos',
    context: 'Experiência na OAB',
    detail: 'Dra. Helena Almeida (12 anos de OAB) e Dra. Marina Cardoso (8 anos de OAB), à frente do escritório há 6 anos.',
    pending: '[INSERIR NÚMEROS DE INSCRIÇÃO OAB/SP DAS SÓCIAS E REGISTRO DA SOCIEDADE]',
  },
  {
    metric: 'Atuação institucional',
    context: 'OAB Campinas e imprensa regional',
    detail: 'Participação na Comissão de Direito de Família da subseção local da OAB, 2 artigos em jornal regional e palestras em curso de cerimonialistas.',
    pending: '[INSERIR NOME DO JORNAL REGIONAL, TÍTULOS DOS 2 ARTIGOS E NOME DO CURSO DE CERIMONIALISTAS]',
  },
  {
    metric: 'Até 24h',
    context: 'Retorno inicial organizado',
    detail: 'Compromisso operacional informado pelas sócias para resposta ao pedido de agendamento em dias úteis.',
    pending: '[CONFIRMAR HORÁRIO DE ATENDIMENTO E SE O PRAZO DE 24H CONSIDERA APENAS DIAS ÚTEIS]',
  },
];

export const OFFER_VARIANTS: Record<OfferVariantId, OfferLandingContent> = {
  pacto: {
    id: 'pacto',
    shortLabel: 'LP 1 · Pacto Antenupcial e Regime de Bens',
    strategicContext:
      'Página dedicada para casais prestes a casar (25 a 40 anos), especialmente sócios de empresas ou detentores de patrimônio prévio, evitando ruído emocional com demandas de divórcio.',
    eyebrow: 'Direito de Família · Campinas (Cambuí) e atendimento online',
    headlines: [
      {
        id: 'pacto-1',
        label: 'Opção 1 (Recomendada)',
        headline: 'Pacto antenupcial e regime de bens pensados com clareza para o seu casamento',
        subheadline:
          'Orientação jurídica em Campinas para casais que desejam formalizar regras patrimoniais transparentes, inclusive quando há participação societária ou bens adquiridos antes da união.',
        recommended: true,
        rationale:
          'Equilibra sofisticação, clareza de oferta, recorte local (Campinas) e o diferencial comprovado do escritório (patrimônio empresarial), sem promessas vedadas pela OAB.',
      },
      {
        id: 'pacto-2',
        label: 'Opção 2 (Foco empresarial)',
        headline: 'Proteja o diálogo do casal e a estrutura do seu patrimônio antes do casamento',
        subheadline:
          'Atendimento consultivo no Cambuí e online para escolher o regime de bens adequado, redigir o pacto antenupcial e alinhar questões societárias sem juridiquês.',
        rationale:
          'Fala diretamente ao nicho de maior valor (empresários e sócios), mas pode soar restrita para casais sem empresa que chegam por busca genérica.',
      },
      {
        id: 'pacto-3',
        label: 'Opção 3 (Busca ativa Google)',
        headline: 'Advocacia em Direito de Família para pacto antenupcial e regime de bens em Campinas',
        subheadline:
          'Com a Dra. Helena Almeida e a Dra. Marina Cardoso, você entende as opções previstas em lei e estrutura o documento antes da ida ao cartório.',
        rationale:
          'Mais direta para visitantes com alta intenção de busca no Google, destacando as sócias já na primeira dobra.',
      },
    ],
    primaryCta: 'Solicitar agendamento de consulta',
    ctaMicrocopy: 'Triagem inicial sigilosa · Retorno da equipe em até 24 horas úteis',
    heroProofLine:
      '6 anos em Campinas · Comissão de Direito de Família da OAB local · 23 avaliações no Google (nota 4,8)',
    problemSection: {
      heading: 'Decidir o regime de bens no balcão do cartório raramente traz a tranquilidade que o casal busca',
      lead: 'Muitos noivos pesquisam na internet, encontram informações contraditórias sobre separação total, comunhão parcial e cotas de empresa, e chegam perto da data do casamento sem clareza sobre os efeitos práticos da escolha.',
      situations: [
        {
          title: 'Dúvidas entre os regimes previstos em lei',
          detail:
            'Entender como cada regime impacta imóveis financiados, investimentos, heranças futuras e dívidas exige análise do cenário real do casal, não modelos prontos.',
        },
        {
          title: 'Sócios de empresas e participação societária',
          detail:
            'Quando um ou ambos possuem empresa, o regime de bens e o contrato social precisam dialogar para evitar insegurança para o casal e para outros sócios.',
        },
        {
          title: 'Receio de transformar o tema em desgaste',
          detail:
            'Conversar sobre patrimônio antes do casamento pode ser leve e objetivo quando conduzido de forma técnica, acolhedora e sem termos excessivamente jurídicos.',
        },
      ],
    },
    solutionSection: {
      heading: 'Orientação jurídica consultiva, clara e personalizada antes da escritura em cartório',
      body: 'No Almeida & Cardoso Advogados Associados, conduzimos o planejamento matrimonial de forma preventiva e transparente. Explicamos as consequências jurídicas de cada regime, elaboramos a minuta do pacto antenupcial sob medida e orientamos os passos até o registro em cartório — presencialmente no bairro Cambuí ou por videoconferência.',
      afterClick:
        'Ao enviar sua solicitação pelo formulário desta página, nossa equipe faz uma breve triagem das informações essenciais e retorna em até 24 horas úteis para informar disponibilidade de agenda e as condições da consulta inicial.',
      imageSrc: OFFICE_IMAGES.detail,
      imageAlt: 'Mesa de madeira clara com caderno aberto e xícara em ambiente tranquilo de atendimento jurídico',
      imagePendingNote: '[IMAGEM ILUSTRATIVA DE PROTÓTIPO — SUBSTITUIR POR FOTO REAL DO ESCRITÓRIO NO CAMBUÍ, SE DISPONÍVEL]',
    },
    processSection: {
      heading: 'Como funciona o atendimento',
      subtitle: 'Um percurso objetivo, explicado em etapas para que o casal saiba exatamente o que esperar desde o primeiro contato.',
      steps: [
        {
          number: '01',
          title: 'Triagem e agendamento',
          description:
            'Você preenche o formulário com o tipo de demanda e a preferência de atendimento (presencial no Cambuí ou online). Em até 24 horas úteis, retornamos com os horários e orientações sobre a consulta.',
          pendingNote: '[CONFIRMAR COM AS SÓCIAS SE A CONSULTA INICIAL É PAGA E SE O VALOR É INFORMADO PRIVADAMENTE ANTES DO AGENDAMENTO]',
        },
        {
          number: '02',
          title: 'Consulta de diagnóstico patrimonial e familiar',
          description:
            'Em reunião sigilosa com a Dra. Helena Almeida ou a Dra. Marina Cardoso, ouvimos os objetivos do casal, analisamos bens existentes, planos futuros e eventual participação em empresas.',
        },
        {
          number: '03',
          title: 'Proposta de atuação e elaboração da minuta',
          description:
            'Caso o casal decida seguir com a contratação, enviamos a proposta de honorários por escrito. Aprovada a contratação, elaboramos a minuta personalizada do pacto antenupcial e revisamos cada cláusula em linguagem acessível.',
          pendingNote: '[INSERIR PRAZO MÉDIO CONFIRMADO PELAS SÓCIAS PARA ENTREGA DA MINUTA, SE DESEJAREM INFORMAR]',
        },
        {
          number: '04',
          title: 'Orientação para escritura e registro',
          description:
            'Orientamos a etapa de lavratura da escritura pública no Tabelionato de Notas e os procedimentos seguintes junto ao Cartório de Registro Civil para que o documento produza efeitos regulares.',
        },
      ],
    },
    deliverablesSection: {
      heading: 'O que está incluído no trabalho e como isso apoia a decisão do casal',
      subtitle:
        'Separamos com transparência o que é entregue no serviço consultivo dos benefícios práticos buscados, sem prometer resultados que dependam de terceiros ou de eventos futuros.',
      items: [
        {
          deliverable: 'Análise individualizada dos regimes de bens aplicáveis ao cenário do casal',
          realisticBenefit:
            'Ajuda os noivos a decidir com base na legislação vigente e em sua realidade patrimonial, em vez de depender de textos genéricos da internet.',
        },
        {
          deliverable: 'Avaliação preventiva de participação societária e bens pré-existentes',
          realisticBenefit:
            'Permite alinhar as regras do casamento à estrutura empresarial existente, reduzindo pontos de ambiguidade para o casal e demais sócios.',
        },
        {
          deliverable: 'Redação e revisão explicada da minuta do pacto antenupcial',
          realisticBenefit:
            'Garante que ambas as partes compreendam cada cláusula antes da assinatura em cartório, favorecendo um acordo transparente.',
        },
        {
          deliverable: 'Orientação sobre documentação e trâmite cartorário',
          realisticBenefit:
            'Organiza a sequência prática entre Tabelionato de Notas e Registro Civil, diminuindo idas desnecessárias e retrabalho.',
        },
      ],
    },
    fitSection: {
      heading: 'Para quem este atendimento é adequado',
      forWhom: [
        'Casais com casamento marcado ou em planejamento que desejam escolher o regime de bens com orientação técnica.',
        'Empreendedores e sócios de empresas que precisam alinhar proteção societária e regras patrimoniais antes do casamento.',
        'Casais que já vivem em união estável ou pretendem alterar o regime de bens e buscam esclarecimento sobre os caminhos legais.',
        'Pessoas em Campinas, Região Metropolitana ou outras cidades que valorizam atendimento consultivo, discreto e sem juridiquês.',
      ],
      notForWhom: [
        'Quem busca apenas um "modelo pronto de pacto" sem análise individual da realidade do casal.',
        'Quem procura cotação imediata por preço mínimo sem avaliação prévia da complexidade patrimonial e documental.',
        'Situações que não pertencem ao Direito de Família ou que exijam consultoria tributária exclusiva fora do escopo cível/familiar [CONFIRMAR LIMITE DE ESCOPO COM AS SÓCIAS].',
      ],
    },
    objectionsSection: {
      heading: 'Dúvidas comuns antes de agendar a consulta',
      subtitle: 'Respondemos de forma direta às preocupações mais frequentes de quem pesquisa sobre pacto antenupcial.',
      items: [
        {
          objection: '“O cartório já não faz o pacto antenupcial sem advogado?”',
          response:
            'O tabelião lavra a escritura pública com fé pública, mas não presta assessoria jurídica personalizada para analisar contratos sociais, impactos sucessórios ou cenários patrimoniais específicos do casal. A advocacia consultiva atua justamente antes da lavratura, para estruturar a minuta conforme as necessidades reais de ambos.',
          proofNeeded: 'Explicação técnica validada pelas sócias; pode ser apoiada por artigo autoral das sócias sobre o tema.',
        },
        {
          objection: '“Falar de pacto antenupcial não gera desconforto ou briga entre o casal?”',
          response:
            'Na prática consultiva, o pacto funciona como um instrumento de diálogo e clareza. Conduzimos a conversa de forma acolhedora e imparcial, traduzindo os termos legais para que o casal tome decisões conscientes enquanto está em harmonia.',
          proofNeeded: 'Palestras realizadas em curso de cerimonialistas e foco comprovado do escritório em soluções consensuais.',
        },
        {
          objection: '“Quanto custa fazer um pacto antenupcial? Por que o valor não está no site?”',
          response:
            'Em respeito ao Código de Ética e ao Provimento 205/2021 da OAB, não divulgamos tabelas ou valores promocionais em página pública. Além disso, o escopo varia conforme a complexidade patrimonial (por exemplo, presença de participações societárias ou imóveis). As condições da consulta e, depois, a proposta formal de honorários são apresentadas com total clareza de forma reservada.',
          proofNeeded: 'Conformidade direta com o Código de Ética da OAB e envio formal de proposta por escrito.',
        },
      ],
    },
    faqs: [
      {
        question: 'Com quanto tempo de antecedência do casamento devo procurar orientação para o pacto antenupcial?',
        answer:
          'O ideal é iniciar a conversa antes de dar entrada na habilitação do casamento no Cartório de Registro Civil, pois a escritura do pacto antenupcial precisa ser apresentada nesse processo. [CONFIRMAR COM AS SÓCIAS SE DESEJAM CITAR UMA ANTECEDÊNCIA RECOMENDADA, EX.: 60 A 90 DIAS].',
      },
      {
        question: 'Precisamos ir presencialmente ao escritório no Cambuí ou podemos fazer online?',
        answer:
          'Atendemos presencialmente no bairro Cambuí, em Campinas, e também por videoconferência para a Região Metropolitana e clientes que preferem praticidade. A etapa de assinatura em cartório segue as regras do tabelionato escolhido.',
      },
      {
        question: 'Um de nós tem participação em empresa. O pacto antenupcial protege os outros sócios?',
        answer:
          'A escolha do regime de bens e cláusulas específicas no pacto antenupcial são ferramentas importantes para organizar os reflexos patrimoniais das cotas societárias. Na consulta, avaliamos o cenário da empresa e, quando necessário, alinhamos a análise ao contrato social.',
        oabNote: 'Validar redação com as sócias para não sugerir blindagem patrimonial absoluta.',
      },
      {
        question: 'A consulta inicial já gera obrigação de contratar a elaboração do pacto?',
        answer:
          'Não. A consulta inicial tem o objetivo de analisar o caso, esclarecer opções legais e indicar os caminhos adequados. A contratação da elaboração da minuta é uma etapa posterior, formalizada mediante proposta e contrato de honorários.',
      },
      {
        question: 'O que não está incluído nos honorários advocatícios do pacto antenupcial?',
        answer:
          'Emolumentos e taxas cobradas pelos cartórios (Tabelionato de Notas e Cartório de Registro Civil), certidões atualizadas e eventuais registros em cartório de imóveis são despesas cartorárias pagas diretamente aos respectivos órgãos. [CONFIRMAR LISTA COMPLETA DE ITENS NÃO INCLUÍDOS COM AS SÓCIAS].',
      },
    ],
    finalCta: {
      heading: 'Converse com calma sobre o regime de bens antes de dar o próximo passo',
      body: 'Se vocês estão organizando o casamento e querem orientação técnica, discreta e clara em Campinas ou online, envie sua solicitação de agendamento. O formulário leva menos de dois minutos e ajuda nossa equipe a direcionar seu atendimento sem perda de tempo.',
      afterSubmit:
        'O que acontece depois: nossa equipe analisa sua solicitação em sigilo e retorna em até 24 horas úteis para confirmar horário e condições da consulta inicial.',
      buttonLabel: 'Solicitar agendamento de consulta',
    },
  },

  divorcio: {
    id: 'divorcio',
    shortLabel: 'LP 2 · Divórcio Consensual e Orientação Familiar',
    strategicContext:
      'Página dedicada para pessoas em momento de separação (30 a 55 anos), com tom acolhedor, sereno e discreto, priorizando soluções consensuais e privacidade.',
    eyebrow: 'Direito de Família · Atendimento sigiloso em Campinas (Cambuí) e online',
    headlines: [
      {
        id: 'divorcio-1',
        label: 'Opção 1 (Recomendada)',
        headline: 'Divórcio consensual conduzido com acolhimento, discrição e segurança jurídica',
        subheadline:
          'Orientação em Direito de Família em Campinas e online para quem busca encerrar o vínculo conjugal de forma pacífica, organizada e sem exposição desnecessária.',
        recommended: true,
        rationale:
          'Ataca de frente as duas maiores dores emocionais do briefing (medo de exposição e receio de conflito), mantendo absoluta sobriedade ética segundo a OAB.',
      },
      {
        id: 'divorcio-2',
        label: 'Opção 2 (Foco em clareza de etapas)',
        headline: 'Um caminho sereno e estruturado para formalizar o divórcio consensual',
        subheadline:
          'Com a Dra. Helena Almeida e a Dra. Marina Cardoso, você compreende seus direitos, organiza a partilha e conduz cada etapa com respeito e sigilo.',
        rationale:
          'Reforça previsibilidade de processo e traz o nome das sócias já na primeira dobra para construir vínculo imediato.',
      },
      {
        id: 'divorcio-3',
        label: 'Opção 3 (Busca ativa local)',
        headline: 'Advocacia de Família em Campinas com foco em divórcio consensual e soluções pacíficas',
        subheadline:
          'Atendimento presencial no Cambuí e online para todo o país em divórcios consensuais, com condução humanizada de partilha, guarda e pensão.',
        rationale:
          'Alinhada a quem busca diretamente no Google e já sabe que precisa de advogado especializado em Direito de Família.',
      },
    ],
    primaryCta: 'Agendar conversa inicial sigilosa',
    ctaMicrocopy: 'Sigilo profissional absoluto · Retorno da equipe em até 24 horas úteis',
    heroProofLine:
      '6 anos em Campinas · Foco em soluções consensuais · 23 avaliações no Google (nota 4,8)',
    problemSection: {
      heading: 'Encerrar um ciclo já é delicado o suficiente sem o peso da insegurança jurídica',
      lead: 'Muitas pessoas adiam a formalização do divórcio por temer que a busca por orientação transforme uma decisão madura em disputa judicial demorada, cara ou exposta.',
      situations: [
        {
          title: 'Receio de que o diálogo vire conflito',
          detail:
            'Quando o atendimento prioriza a escuta e a construção de acordos equilibrados, é possível organizar partilha, guarda e pensão sem estimular embates desnecessários.',
        },
        {
          title: 'Medo de exposição pessoal ou familiar',
          detail:
            'Todo contato e documento é tratado sob rigoroso sigilo profissional. Quando aplicável, o divórcio consensual também pode ser formalizado em cartório ou por via digital.',
        },
        {
          title: 'Incerteza sobre documentos, custos e prazos',
          detail:
            'Entender antecipadamente se o seu caso permite via extrajudicial (cartório) ou judicial consensual traz clareza prática desde a primeira conversa.',
        },
      ],
    },
    solutionSection: {
      heading: 'Condução técnica, acolhedora e discreta do início ao fim do acordo',
      body: 'No Almeida & Cardoso Advogados Associados, atuamos com foco em soluções consensuais para preservar a dignidade das partes e, quando há filhos, o bem-estar da família. Explicamos cada etapa em linguagem clara, organizamos a minuta do acordo e acompanhamos o procedimento em cartório ou judicialmente, presencialmente no Cambuí ou online para clientes de Campinas e de outras cidades.',
      afterClick:
        'Após o envio do formulário sigiloso, nossa equipe faz uma triagem objetiva do seu cenário e retorna em até 24 horas úteis para alinhar horário e informações da consulta inicial.',
      imageSrc: OFFICE_IMAGES.detail,
      imageAlt: 'Ambiente reservado de atendimento em madeira natural e tons areia transmitindo calma e discrição',
      imagePendingNote: '[IMAGEM ILUSTRATIVA DE PROTÓTIPO — SUBSTITUIR POR FOTO REAL DO ESPAÇO DE ATENDIMENTO NO CAMBUÍ]',
    },
    processSection: {
      heading: 'Como funciona a condução do divórcio consensual',
      subtitle: 'Etapas transparentes para que você saiba exatamente o que esperar, sem surpresas ou termos difíceis.',
      steps: [
        {
          number: '01',
          title: 'Contato sigiloso e agendamento',
          description:
            'Você preenche o formulário indicando o tema e se prefere atendimento presencial no Cambuí ou por videoconferência. Retornamos em até 24 horas úteis com os horários disponíveis.',
          pendingNote: '[CONFIRMAR POLÍTICA DA CONSULTA INICIAL — SE É COBRADA E COMO É INFORMADA NA TRIAGEM]',
        },
        {
          number: '02',
          title: 'Escuta acolhedora e análise do cenário',
          description:
            'Em consulta reservada com uma das sócias, analisamos o regime de bens, a existência de filhos menores, imóveis ou empresas e explicamos qual via legal (cartório ou judicial consensual) se aplica ao seu caso.',
        },
        {
          number: '03',
          title: 'Construção clara da minuta do acordo',
          description:
            'Mediante contratação formal por escrito, estruturamos os termos do divórcio — partilha de bens, guarda, convivência e pensão, quando houver — buscando equilíbrio e segurança jurídica para evitar revisões futuras.',
        },
        {
          number: '04',
          title: 'Formalização em cartório ou homologação judicial',
          description:
            'Acompanhamos a assinatura (presencial ou digital, conforme o caso) e orientamos a averbação na certidão de casamento e eventual regularização de registros.',
          pendingNote: '[NÃO PROMETER PRAZO FIXO DE CONCLUSÃO — PRAZOS DEPENDEM DE CARTÓRIO, PODER JUDICIÁRIO E DOCUMENTAÇÃO]',
        },
      ],
    },
    deliverablesSection: {
      heading: 'O que está incluído na atuação e como isso traz tranquilidade prática',
      subtitle:
        'Transparência sobre o trabalho jurídico realizado, mantendo expectativas realistas conforme as circunstâncias de cada família.',
      items: [
        {
          deliverable: 'Diagnóstico jurídico sobre a via adequada (extrajudicial ou judicial consensual)',
          realisticBenefit:
            'Permite iniciar o procedimento pelo caminho correto desde o princípio, evitando retrabalho documental.',
        },
        {
          deliverable: 'Redação técnica da minuta de acordo (partilha, guarda, convivência e alimentos)',
          realisticBenefit:
            'Reduz ambiguidades que costumam gerar novos desgastes meses ou anos depois da separação.',
        },
        {
          deliverable: 'Análise cuidadosa quando há bens complexos ou participação em empresas',
          realisticBenefit:
            'Ajuda a estruturar a divisão patrimonial de forma organizada, preservando a continuidade das atividades profissionais.',
        },
        {
          deliverable: 'Acompanhamento completo até a formalização e orientação para averbações',
          realisticBenefit:
            'Oferece respaldo contínuo durante todo o processo, inclusive à distância para divórcios consensuais online.',
        },
      ],
    },
    fitSection: {
      heading: 'Para quem este atendimento é adequado',
      forWhom: [
        'Pessoas ou casais que decidiram se separar e desejam formalizar um divórcio consensual com discrição e respeito.',
        'Famílias que buscam organizar partilha de bens (incluindo empresas ou imóveis), guarda e pensão de forma clara e equilibrada.',
        'Quem precisa de orientação prévia reservada para compreender seus direitos antes de conversar com o cônjuge.',
        'Moradores de Campinas e região (presencial ou online) e clientes de outras cidades que buscam divórcio consensual online.',
      ],
      notForWhom: [
        'Quem espera promessa de resultado específico em juízo ou garantia de prazo fechado de decisão judicial ou cartorária.',
        'Quem procura serviço padronizado de baixo custo sem análise individual da partilha e das implicações patrimoniais.',
        'Demandas que não envolvem Direito de Família ou cível correlato.',
      ],
    },
    objectionsSection: {
      heading: 'Principais dúvidas de quem considera um divórcio consensual',
      subtitle: 'Informações honestas para reduzir a ansiedade antes da primeira conversa.',
      items: [
        {
          objection: '“Se estamos de acordo, precisamos mesmo de advogado?”',
          response:
            'Sim. Pela legislação brasileira, a assistência de advogado é obrigatória tanto no divórcio consensual em cartório quanto no judicial. Além de requisito legal, a atuação técnica protege ambas as partes contra cláusulas omissas na partilha ou nos acordos familiares.',
          proofNeeded: 'Previsão expressa no Código de Processo Civil (art. 733, §2º) — validar menção com as sócias.',
        },
        {
          objection: '“Contratar advogado vai transformar nossa separação em briga?”',
          response:
            'Não quando o foco do escritório é justamente a solução consensual. Nossa condução é técnica, serena e voltada à construção de acordos claros, evitando a escalada de conflitos. Em muitos casos consensuais, o casal pode inclusive optar por um único advogado assistindo a ambos, conforme avaliação ética de cada situação.',
          proofNeeded: 'Posicionamento comprovado das sócias com foco em soluções consensuais e atendimento humanizado.',
        },
        {
          objection: '“O divórcio vai demorar muito ou expor minha vida pessoal?”',
          response:
            'Processos de família tramitam em segredo de justiça e todo o atendimento no escritório é resguardado por sigilo profissional. Embora não seja ético prometer prazos fixos — pois dependem de documentação, cartório ou agenda do Judiciário —, a via consensual tende a ser consideravelmente mais organizada e ágil do que uma disputa litigiosa.',
          proofNeeded: 'Regra legal de segredo de justiça (CPC) e compromisso de sigilo profissional da OAB.',
        },
      ],
    },
    faqs: [
      {
        question: 'Posso fazer a primeira consulta sozinho(a), antes de conversar com meu cônjuge?',
        answer:
          'Sim. Muitas pessoas procuram primeiro uma consulta individual e sigilosa para entender seus direitos, organizar documentos e avaliar as possibilidades antes de iniciar a conversa sobre o acordo.',
      },
      {
        question: 'É possível fazer divórcio consensual online morando fora de Campinas?',
        answer:
          'Sim. Divórcios consensuais podem ser conduzidos de forma online para clientes de outras cidades, utilizando videoconferência e plataformas digitais oficiais de assinatura, conforme os requisitos legais aplicáveis ao caso.',
      },
      {
        question: 'Temos filhos menores. Ainda é possível fazer o divórcio de forma consensual?',
        answer:
          'Sim. A existência de filhos menores não impede o divórcio consensual. O acordo sobre guarda, convivência e pensão alimentícia será estruturado com cuidado e submetido ao trâmite legal exigido (incluindo análise do Ministério Público quando aplicável). [VALIDAR ATUALIZAÇÃO SOBRE RESOLUÇÃO CNJ 571/2024 COM AS SÓCIAS ANTES DE PUBLICAR].',
        oabNote: 'Ponto técnico jurídico a validar com as sócias conforme normas atuais do CNJ.',
      },
      {
        question: 'Os valores de honorários e custos de cartório são informados antes da contratação?',
        answer:
          'Sim. Após compreender a complexidade do seu caso na consulta inicial, apresentamos a proposta de honorários por escrito, em PDF, detalhando o que está incluído e indicando quais despesas pertencem a cartórios, custas judiciais ou impostos eventualmente aplicáveis.',
      },
    ],
    finalCta: {
      heading: 'Dê o primeiro passo com privacidade e orientação segura',
      body: 'Você não precisa tomar todas as decisões hoje. Uma conversa inicial reservada ajuda a clarear o cenário, organizar dúvidas e definir o caminho mais sereno para a sua família.',
      afterSubmit:
        'O que acontece depois: suas informações são recebidas sob sigilo profissional e nossa equipe retorna em até 24 horas úteis para alinhar o agendamento.',
      buttonLabel: 'Agendar conversa inicial sigilosa',
    },
  },
};

// ============================================================================
// STRATEGIC DOSSIER DATA (SECTIONS 3 TO 10)
// ============================================================================

export const BRIEFING_SUMMARY = [
  {
    label: 'Quem vende',
    value:
      'Almeida & Cardoso Advogados Associados, escritório com 6 anos em Campinas (SP), conduzido pelas sócias Dra. Helena Almeida (12 anos de OAB) e Dra. Marina Cardoso (8 anos de OAB), com 1 estagiária.',
  },
  {
    label: 'O que vende',
    value:
      'Serviços jurídicos em Direito de Família, com foco prioritário nesta iniciativa em Pacto Antenupcial / escolha de regime de bens e Divórcio Consensual (presencial no Cambuí e online).',
  },
  {
    label: 'Para quem',
    value:
      'Dois públicos distintos: (1) casais de 25 a 40 anos prestes a casar — com destaque para sócios de empresas; (2) pessoas de 30 a 55 anos (leve predominância feminina) em processo de separação ou divórcio consensual.',
  },
  {
    label: 'Qual problema atende',
    value:
      'Insegurança jurídica e patrimonial antes do casamento (inclusive envolvendo cotas societárias) e o temor de que um divórcio se torne um processo litigioso, caro, demorado e exposto.',
  },
  {
    label: 'Resultado buscado pelo cliente',
    value:
      'Segurança patrimonial e diálogo claro antes do casamento; ou um divórcio consensual pacífico, discreto, organizado e juridicamente seguro.',
  },
  {
    label: 'Principal diferencial comprovável',
    value:
      'Combinação de atuação focada em soluções consensuais, experiência específica com patrimônio empresarial/societário, atendimento humanizado conduzido pelas sócias e retorno em até 24 horas.',
  },
  {
    label: 'Ação que a página deve gerar',
    value:
      'Agendamento de consulta inicial qualificada via formulário com triagem (substituindo o envio direto e desqualificado para o WhatsApp pessoal da Dra. Helena), com meta de evoluir de ~8 para 20 consultas qualificadas/mês em 6 meses.',
  },
  {
    label: 'Origem provável do visitante',
    value:
      'Hoje: 70% indicação, 20% Instagram (4,1 mil seguidores) e 10% busca orgânica no Google. Próxima fase: busca orgânica local (Campinas), Google Ads (verba prevista de ~R$ 1.500/mês após mensuração pronta) e redes sociais.',
  },
];

export interface GapQuestionGroup {
  category: string;
  questions: { id: string; text: string; impact: string }[];
}

export const GAP_QUESTIONS: GapQuestionGroup[] = [
  {
    category: 'Oferta e escopo',
    questions: [
      {
        id: 'q-oferta-1',
        text: 'A primeira consulta inicial é remunerada ou de triagem? O valor é abatido em caso de contratação?',
        impact: 'Define o texto de expectativa do CTA e filtra os ~40% de curiosos que hoje sobrecarregam a Dra. Helena.',
      },
      {
        id: 'q-oferta-2',
        text: 'O que exatamente entra e o que fica de fora da entrega de Pacto Antenupcial e de Divórcio Consensual (ex.: análise de contrato social, acompanhamento presencial em cartório, ITCMD/ITBI)?',
        impact: 'Evita expectativa irreal e dá concretude a um serviço intangível.',
      },
      {
        id: 'q-oferta-3',
        text: 'Existe prazo médio habitual de entrega da primeira minuta após recebimento dos documentos?',
        impact: 'Permite explicar etapas sem prometer prazos de cartório ou Judiciário.',
      },
    ],
  },
  {
    category: 'Público e arquitetura de funil',
    questions: [
      {
        id: 'q-pub-1',
        text: 'Dentro do orçamento de R$ 4.000, as sócias aprovam publicar duas landing pages dedicadas (uma para Pacto Antenupcial/Regime de Bens e outra para Divórcio Consensual) usando o mesmo sistema visual?',
        impact: 'Decisão crítica de CRO: misturar alegria de casamento com dor de divórcio na mesma página gera dissonância emocional e derruba conversão em anúncios do Google.',
      },
      {
        id: 'q-pub-2',
        text: 'Qual dos dois serviços tem maior margem/prioridade comercial imediata para iniciar os testes de Google Ads?',
        impact: 'Define alocação da verba de R$ 1.500/mês e prioridade do SEO.',
      },
    ],
  },
  {
    category: 'Provas e credibilidade',
    questions: [
      {
        id: 'q-prova-1',
        text: 'Quais são os números de OAB/SP das sócias, o registro da sociedade, o nome exato do jornal regional (2 artigos) e da instituição do curso de cerimonialistas?',
        impact: 'Transforma autoridade genérica em credenciais verificáveis (EEAT para Google e IAs).',
      },
      {
        id: 'q-prova-2',
        text: 'Algumas das 23 avaliações públicas no Google tratam exclusivamente da qualidade do atendimento (sem expor causas) e podem ser referenciadas mediante validação ética?',
        impact: 'Reforça confiança com respeito rigoroso ao sigilo e ao Provimento 205/2021.',
      },
    ],
  },
  {
    category: 'Condições comerciais e dados pendentes',
    questions: [
      {
        id: 'q-com-1',
        text: 'Qual é o ticket médio aproximado de Pacto Antenupcial e de Divórcio Consensual, e quantas das ~8 consultas/mês viram contrato hoje?',
        impact: 'Necessário para projetar viabilidade da verba de R$ 1.500/mês em mídia paga e calcular custo máximo por consulta qualificada.',
      },
      {
        id: 'q-com-2',
        text: 'Como funcionam as formas de pagamento após a consulta (parcelamento, entrada + conclusão)? (Para informação privada pós-triagem, respeitando a OAB).',
        impact: 'Alinha o roteiro de resposta em até 24h da equipe.',
      },
    ],
  },
  {
    category: 'Operação e conversão',
    questions: [
      {
        id: 'q-op-1',
        text: 'Quem assumirá a triagem inicial das mensagens/formulários (ex.: estagiária com roteiro padronizado + WhatsApp Business exclusivo do escritório) para liberar a Dra. Helena?',
        impact: 'Sem processo de atendimento e registro em planilha/CRM simples, aumentar o volume para 20 consultas/mês agravará o gargalo operacional.',
      },
      {
        id: 'q-op-2',
        text: 'Qual é o nome oficial único (Almeida & Cardoso Advogados Associados), endereço completo no Cambuí, telefone principal e horário de atendimento que serão padronizados em site, Google e Instagram?',
        impact: 'Corrige imediatamente a inconsistência de NAP que hoje prejudica a busca local.',
      },
    ],
  },
  {
    category: 'Restrições legais e éticas (OAB)',
    questions: [
      {
        id: 'q-oab-1',
        text: 'As sócias confirmam a revisão final de toda copy sob o Código de Ética da OAB e o Provimento 205/2021 (especialmente vedação a divulgação de honorários, promessa de resultado e captação mercantilista)?',
        impact: 'Obrigatório antes de qualquer publicação ou campanha paga.',
      },
      {
        id: 'q-oab-2',
        text: 'O formulário contará com política de privacidade (LGPD) informando o uso dos dados estritamente para retorno da consulta?',
        impact: 'Obrigatório para conformidade legal e confiança em temas familiares sensíveis.',
      },
    ],
  },
];

export const STRATEGIC_DIAGNOSIS = [
  {
    dimension: 'Decisão arquitetural central (Princípio 1)',
    analysis:
      'O briefing traz dois públicos com estados emocionais opostos: noivos organizando patrimônio (busca preventiva, comparativa e otimista) versus pessoas em divórcio (momento emocional delicado, foco em acolhimento e discrição). Unir as duas ofertas em uma única página dilui a relevância e cria desconforto imediato. Recomendação: construir duas landing pages focadas e independentes dentro do mesmo sistema visual (ambas prototipadas neste aplicativo), com um único objetivo cada — agendar consulta inicial qualificada.',
  },
  {
    dimension: 'Nível de consciência e intenção do visitante',
    analysis:
      'Visitantes vindos do Google têm alta consciência do problema e da solução (buscam advogado para pacto antenupcial ou divórcio consensual em Campinas) e avaliam confiança, postura ética e proximidade. Visitantes do Instagram ou indicações chegam em nível intermediário: precisam entender como o serviço funciona, por que não basta "ir direto ao cartório" e qual é o próximo passo.',
  },
  {
    dimension: 'Principal tensão a abordar',
    analysis:
      'No Pacto Antenupcial: o receio de parecer desconfiado com o(a) parceiro(a) somado à dúvida técnica sobre proteger empresa/bens sem gerar atrito. No Divórcio Consensual: o medo de que chamar um advogado transforme a separação em guerra judicial cara, longa e exposta.',
  },
  {
    dimension: 'Promessa central possível (compatível com a OAB)',
    analysis:
      'Não prometer ganho de causa, rapidez garantida ou "blindagem total". A promessa legítima e sustentada pelo briefing é: condução jurídica técnica, acolhedora, discreta e voltada a acordos claros — com transparência de etapas e retorno em até 24 horas úteis.',
  },
  {
    dimension: 'Mecanismo que torna o serviço compreensível',
    analysis:
      'Explicar o serviço intangível em 4 etapas concretas (Triagem sigilosa -> Consulta de diagnóstico com as sócias -> Elaboração explicada da minuta sob medida -> Orientação para escritura/homologação) + distinção explícita entre o que está incluído e o que são despesas cartorárias.',
  },
  {
    dimension: 'Riscos de confusão, desconfiança ou expectativa irreal',
    analysis:
      '(1) Publicar pacotes ou preços de honorários no site fere o Provimento 205/2021 da OAB; (2) Enviar todos os cliques direto para o WhatsApp pessoal da Dra. Helena perpetua os 40% de curiosos e impede mensurar a origem do lead; (3) Inconsistência de nome e telefone entre o Perfil da Empresa no Google e o site gera desconfiança tanto no visitante quanto nos buscadores.',
  },
  {
    dimension: 'Adequação oferta, público e CTA',
    analysis:
      'Em vez de um botão genérico "Fale no WhatsApp", o CTA principal direciona para um formulário curto de triagem (4 campos + consentimento de sigilo) que qualifica a demanda, captura UTMs automaticamente e organiza o retorno em até 24h — reduzindo curiosos e permitindo escalar de 8 para 20 consultas qualificadas/mês sem colapsar a agenda da Dra. Helena.',
  },
];

export const MESSAGING_STRATEGY = {
  valueProposition:
    'Para casais prestes a casar (inclusive sócios de empresas) e pessoas que buscam um divórcio consensual em Campinas e região, o Almeida & Cardoso Advogados Associados oferece orientação em Direito de Família conduzida com acolhimento, discrição e clareza técnica, focada em acordos seguros e sem juridiquês.',
  corePromise:
    'Conduzir o planejamento do seu regime de bens ou o seu divórcio consensual de forma organizada, reservada e compreensível em cada etapa, com atenção direta das sócias e retorno inicial em até 24 horas úteis.',
  differentiators: [
    'Atuação dedicada a soluções consensuais, priorizando acordos equilibrados para evitar litígios desgastantes.',
    'Experiência específica com casais que possuem patrimônio empresarial e participação societária.',
    'Atendimento conduzido pelas sócias (Dra. Helena Almeida, 12 anos de OAB, e Dra. Marina Cardoso, 8 anos de OAB), em um escritório consolidado há 6 anos no Cambuí, Campinas.',
    'Flexibilidade de atendimento presencial no bairro Cambuí e online para a Região Metropolitana (e outras cidades em divórcios consensuais).',
    'Compromisso operacional de retorno ao pedido de agendamento em até 24 horas.',
  ],
  supportingMessages: [
    'Linguagem clara e respeitosa: traduzimos opções legais e cláusulas para que você decida com tranquilidade.',
    'Sigilo profissional e discrição em cada contato, especialmente em momentos familiares delicados.',
    'Atuação reconhecida localmente: participação na Comissão de Direito de Família da OAB local, artigos publicados em jornal regional e palestras para cerimonialistas.',
    'Transparência sobre o escopo: explicamos antes o que faz parte da assessoria jurídica e o que corresponde a trâmites e taxas de cartório.',
  ],
  toneOfVoice: [
    'Sofisticado sem ser distante: vocabulário culto, mas acessível e humano.',
    'Acolhedor e sereno: especialmente na página de divórcio, sem dramatização nem julgamento.',
    'Sobriedade ética (OAB): informativo, técnico e confiável; jamais apelativo, urgente ou promocional.',
    'Sem juridiquês excessivo: quando um termo legal for necessário (ex.: lavratura, averbação), explicá-lo no próprio contexto.',
  ],
  vocabulary: {
    confirmedFromBrief: [
      'Pacto antenupcial',
      'Regime de bens',
      'Divórcio consensual',
      'Patrimônio empresarial / participação societária',
      'Atendimento humanizado e discreto',
      'Cambuí / Campinas',
      'Evitar briga / solução consensual',
    ],
    hypothesesToValidate: [
      '“Preciso mesmo de advogado para divórcio em cartório?” (hipótese de busca)',
      '“Como proteger minha empresa antes de casar” (hipótese de busca)',
      '“Separação total ou comunhão parcial de bens” (hipótese de busca)',
      '“Divórcio amigável online” (hipótese de busca)',
      '“Consulta sigilosa antes de pedir separação” (hipótese de intenção)',
    ],
  },
  primaryCtaOptions: [
    {
      text: 'Solicitar agendamento de consulta',
      note: 'Recomendada para LP de Pacto Antenupcial: clara, sóbria e alinhada ao Provimento 205/2021.',
    },
    {
      text: 'Agendar conversa inicial sigilosa',
      note: 'Recomendada para LP de Divórcio Consensual: reforça acolhimento e privacidade sem tom comercial.',
    },
    {
      text: 'Solicitar orientação sobre meu caso',
      note: 'Boa alternativa para testes A/B em tráfego vindo de Instagram (consciência intermediária).',
    },
    {
      text: 'Agendar consulta presencial ou online',
      note: 'Destaca imediatamente a conveniência de Cambuí + videoconferência.',
    },
    {
      text: 'Falar com a equipe para agendar',
      note: 'Sinaliza que há triagem organizada (reduz expectativa de consultoria gratuita no WhatsApp).',
    },
  ],
  secondaryCtaRecommendation:
    'Recomendação estratégica: NÃO adicionar CTA secundário concorrente (como botão flutuante de WhatsApp aberto ou download genérico) na primeira dobra. Motivo: o WhatsApp direto sem triagem é justamente a causa dos 40% de curiosos e da falta de rastreamento de origem. Se as sócias desejarem oferecer WhatsApp como canal complementar, ele deve aparecer apenas após o preenchimento da triagem ou no rodapé institucional com mensagem pré-preenchida e evento rastreado no GA4.',
};

export const PAGE_ARCHITECTURE = [
  {
    order: '01',
    section: 'Primeira dobra (Hero)',
    objective: 'Comunicar imediatamente o serviço, o público e a cidade, gerando reconhecimento e segurança nos primeiros 5 segundos.',
    essentialContent: 'Título com proposta de valor, subtítulo explicando para quem é e como ajuda, CTA único, foto real do escritório/sócias e linha sóbria de credenciais reais.',
    proofRequired: 'Foto profissional das sócias ou do espaço no Cambuí + dados reais (6 anos, OAB local, 23 avaliações / nota 4,8).',
    cta: 'Solicitar agendamento de consulta (LP 1) / Agendar conversa inicial sigilosa (LP 2).',
  },
  {
    order: '02',
    section: 'Identificação da situação (Problema)',
    objective: 'Demonstrar compreensão empática e precisa da dúvida real sem dramatizar ou apelar para medo.',
    essentialContent: '3 cenários concretos vividos pelo público (ex.: escolha no balcão do cartório, cotas de empresa, medo de exposição/briga).',
    proofRequired: 'Coerência com as objeções relatadas no briefing.',
    cta: 'Nenhum (leitura de reconhecimento).',
  },
  {
    order: '03',
    section: 'Apresentação da solução',
    objective: 'Explicar o que é o serviço consultivo, como atende à demanda e exatamente o que acontece após o clique.',
    essentialContent: 'Descrição clara do atendimento presencial (Cambuí) e online, atuação das sócias e explicação do fluxo pós-formulário.',
    proofRequired: 'Foto real do ambiente de consulta e confirmação do prazo de retorno de até 24h úteis.',
    cta: 'Link discreto para a seção de agendamento.',
  },
  {
    order: '04',
    section: 'Como funciona (4 etapas)',
    objective: 'Tornar o serviço jurídico tangível e reduzir a ansiedade sobre burocracia e próximos passos.',
    essentialContent: '4 passos numerados: Triagem -> Consulta com as sócias -> Proposta e minuta personalizada -> Orientação cartorária/homologação.',
    proofRequired: 'Validação do fluxo operacional e política de consulta inicial pelas sócias.',
    cta: 'Nenhum.',
  },
  {
    order: '05',
    section: 'Entregáveis e benefícios realistas',
    objective: 'Mostrar o valor concreto da contratação sem confundir entregáveis com garantias de resultado.',
    essentialContent: 'Tabela/lista em duas colunas ligando cada entrega técnica ao benefício prático esperado.',
    proofRequired: 'Lista confirmada do que está incluído e excluído (custas de cartório, impostos).',
    cta: 'Nenhum.',
  },
  {
    order: '06',
    section: 'Diferenciais e adequação (Para quem é / Não é)',
    objective: 'Qualificar o visitante e desestimular curiosos por preço mínimo de forma elegante.',
    essentialContent: 'Lista clara de perfis atendidos (incluindo sócios de empresas e divórcio consensual) e perfis não atendidos.',
    proofRequired: 'Critérios validados pelas sócias.',
    cta: 'Nenhum.',
  },
  {
    order: '07',
    section: 'Quem conduz seu atendimento & Credibilidade',
    objective: 'Construir confiança institucional com fatos verificáveis e estrito respeito à OAB.',
    essentialContent: 'Apresentação da Dra. Helena Almeida e Dra. Marina Cardoso, tempo de OAB, 6 anos de escritório, Comissão OAB, artigos, palestras e nota no Google.',
    proofRequired: '[PENDENTE] Fotos reais das sócias, números OAB/SP, nomes do jornal e curso de cerimonialistas, link unificado do Google.',
    cta: 'Nenhum.',
  },
  {
    order: '08',
    section: 'Objeções e dúvidas centrais',
    objective: 'Desarmar objeções reais ("cartório faz sozinho?", "vai virar briga?", "por que não há preço no site?").',
    essentialContent: 'Respostas francas, educativas e fundamentadas na ética da OAB e na prática consensual.',
    proofRequired: 'Validação técnica das sócias sobre CPC / Resolução CNJ vigente.',
    cta: 'Nenhum.',
  },
  {
    order: '09',
    section: 'Perguntas frequentes (FAQ)',
    objective: 'Responder dúvidas práticas e estruturar conteúdo útil para buscadores e respostas de IA.',
    essentialContent: '4 a 5 perguntas diretas em formato acordeão acessível (também marcáveis com FAQPage Schema após validação).',
    proofRequired: 'Revisão jurídica das sócias nos itens pendentes (antecedência, filhos menores, despesas não incluídas).',
    cta: 'Nenhum.',
  },
  {
    order: '10',
    section: 'Formulário de triagem e CTA final',
    objective: 'Converter o visitante qualificado com baixa fricção, sigilo explícito e captura de origem (UTM).',
    essentialContent: 'Recapitulação serena, formulário enxuto (Nome, WhatsApp/E-mail, Demanda, Modalidade, Origem, Breve contexto), aviso de sigilo/LGPD e confirmação clara.',
    proofRequired: 'Política de Privacidade (LGPD) e integração com planilha/CRM + GA4.',
    cta: 'Solicitar agendamento de consulta / Agendar conversa inicial sigilosa.',
  },
];

export const UX_DIRECTION = {
  aboveTheFoldHierarchy: [
    '1º nível: Identificação contextual discreta (Direito de Família · Campinas / Cambuí e online).',
    '2º nível: Título principal em serifa editorial (Cormorant Garamond) com proposta de valor direta.',
    '3º nível: Subtítulo em sans-serif limpa (DM Sans) explicando para quem é e como o escritório ajuda.',
    '4º nível: Botão de CTA único em azul-marinho profundo (#132238) com microcopy de sigilo e retorno em até 24h úteis.',
    '5º nível: Fotografia real e acolhedora das sócias ou sala de atendimento no Cambuí + linha única de provas verificáveis.',
  ],
  visualElementsToUse: [
    'Fotos profissionais reais das sócias Dra. Helena Almeida e Dra. Marina Cardoso (já disponíveis segundo o briefing), priorizando luz natural e postura acolhedora.',
    'Fotografia real da sala de reunião no Cambuí para transmitir discrição e materialidade.',
    'Monograma tipográfico sóbrio A&C aplicado com moderação no cabeçalho e rodapé.',
    'Estrutura editorial limpa em azul-marinho (#132238) e areia (#FAF8F4 / #F3EFE7), respeitando a identidade já existente.',
  ],
  elementsToAvoid: [
    'Balanças da justiça genéricas, martelos de juiz ou bancos de imagem artificiais de casais discutindo.',
    'Pop-ups de entrada, contadores regressivos, selos de "desconto", "consulta grátis" ou gatilhos de escassez (vedados pelo Código de Ética da OAB).',
    'Botão pulsante de WhatsApp flutuante disputando atenção com o formulário de triagem.',
    'Blocos extensos de texto sem respiro visual ou jargão jurídico não explicado.',
  ],
  mobileAndPerformance: [
    'Substituir o site atual de 2019 (PageSpeed mobile ~38) por landing pages leves, imagens otimizadas em WebP/AVIF com dimensões fixas (evitando CLS) e carregamento prioritário (LCP) na primeira dobra.',
    'Alvos de toque >= 44px em botões, acordeões de FAQ e campos de formulário.',
    'Cabeçalho simples de uma linha com altura reduzida no celular para preservar leitura imediata.',
    'Formulário de coluna única no mobile, com teclados nativos corretos (tel, email) e validação clara em tempo real.',
  ],
  accessibility: [
    'Contraste mínimo WCAG AA (>= 4,5:1) entre azul-marinho #132238 e fundo areia #FAF8F4 (razão superior a 13:1).',
    'Navegação completa por teclado com anel de foco visível (:focus-visible).',
    'Textos alternativos descritivos em todas as imagens e atributos aria-expanded/aria-controls nos itens de FAQ.',
    'Nunca sinalizar erro ou status apenas por cor — sempre acompanhar com texto explicativo.',
  ],
  frictionAndLeadQuality: [
    'O formulário substitui o "Oi, quanto custa?" solto no WhatsApp por 5 campos objetivos que registram demanda, cidade/modalidade e origem do contato.',
    'Informar claramente antes do envio que a equipe retorna em até 24 horas úteis para alinhar agenda e condições da consulta inicial reduz drasticamente curiosos.',
    'Capturar parâmetros UTM (utm_source, utm_medium, utm_campaign) em campos ocultos do formulário para alimentar a planilha/CRM desde o dia 1.',
  ],
};

export const SEO_PLAN = {
  disclaimer:
    'Importante (Princípio 12): nenhuma landing page, por si só, garante primeira posição no Google ou recomendação por ferramentas de IA (como ChatGPT, Gemini ou Perplexity). O que aumenta de forma consistente a elegibilidade orgânica e a citabilidade por IAs é a combinação de clareza editorial, estrutura técnica rápida, consistência cadastral (NAP), autoridade verificável fora do site e conteúdo educativo recorrente.',
  criticalNapAlert: {
    issue: 'Inconsistência cadastral crítica detectada no briefing',
    details:
      'Hoje o Google Perfil da Empresa exibe "Almeida e Cardoso Advocacia" com um número de telefone, enquanto o site exibe "Almeida & Cardoso Advogados Associados" com outro telefone. Essa divergência enfraquece a confiança local do Google e confunde sistemas de IA que cruzam entidades.',
    action:
      'Definir 1 nome oficial exato, 1 telefone/WhatsApp comercial principal do escritório e 1 endereço completo no Cambuí, replicando-os de forma idêntica no site, Schema.org, Google Perfil da Empresa, Instagram, OAB e diretórios jurídicos.',
  },
  pages: [
    {
      page: 'LP 1 — Pacto Antenupcial e Regime de Bens',
      searchIntent: 'Comercial / informacional de fundo de funil (casais buscando orientação antes do casamento em Campinas).',
      keywordHypothesis:
        'Hipótese prioritária (requer validação no Google Keyword Planner / Search Console): "advogado pacto antenupcial campinas", "pacto antenupcial regime de bens campinas", "advogado de família casamento campinas".',
      seoTitle: 'Pacto Antenupcial e Regime de Bens em Campinas | Almeida & Cardoso',
      metaDescription:
        'Orientação jurídica em pacto antenupcial, escolha de regime de bens e patrimônio empresarial em Campinas (Cambuí) e online. Agende sua consulta.',
      headings: [
        'H1: Pacto antenupcial e regime de bens pensados com clareza para o seu casamento',
        'H2: Decidir o regime de bens no balcão do cartório raramente traz a tranquilidade que o casal busca',
        'H2: Orientação jurídica consultiva, clara e personalizada antes da escritura em cartório',
        'H2: Como funciona o atendimento',
        'H2: O que está incluído no trabalho e como isso apoia a decisão do casal',
        'H2: Para quem este atendimento é adequado',
        'H2: Quem conduz o atendimento — Almeida & Cardoso Advogados Associados',
        'H2: Perguntas frequentes sobre pacto antenupcial em Campinas',
      ],
    },
    {
      page: 'LP 2 — Divórcio Consensual',
      searchIntent: 'Comercial / orientação imediata (pessoas buscando formalizar divórcio amigável com discrição em Campinas ou online).',
      keywordHypothesis:
        'Hipótese prioritária (requer validação em dados reais): "advogado divórcio consensual campinas", "divórcio amigável campinas", "divórcio consensual online advogado".',
      seoTitle: 'Divórcio Consensual em Campinas e Online | Almeida & Cardoso',
      metaDescription:
        'Atendimento acolhedor e sigiloso para divórcio consensual no Cambuí, Campinas e online. Foco em soluções pacíficas, partilha, guarda e pensão.',
      headings: [
        'H1: Divórcio consensual conduzido com acolhimento, discrição e segurança jurídica',
        'H2: Encerrar um ciclo já é delicado o suficiente sem o peso da insegurança jurídica',
        'H2: Condução técnica, acolhedora e discreta do início ao fim do acordo',
        'H2: Como funciona a condução do divórcio consensual',
        'H2: O que está incluído na atuação e como isso traz tranquilidade prática',
        'H2: Quem conduz o atendimento — Almeida & Cardoso Advogados Associados',
        'H2: Perguntas frequentes sobre divórcio consensual',
      ],
    },
  ],
  questionsForSearchAndAi: [
    'Preciso de advogado para fazer pacto antenupcial ou divórcio consensual em cartório?',
    'Como escolher o regime de bens quando um dos noivos é sócio de empresa?',
    'Qual a diferença prática entre comunhão parcial, separação total e pacto antenupcial?',
    'Como funciona o divórcio consensual online para quem mora em Campinas ou em outra cidade?',
    'Quais documentos costumam ser necessários para iniciar o pacto antenupcial ou divórcio?',
  ],
  complementaryPages: [
    'Página institucional "Sobre as Sócias" com biografias completas, OAB/SP, participação na Comissão de Direito de Família, links para os 2 artigos publicados no jornal regional e histórico de palestras para cerimonialistas (essencial para autoridade verificável / E-E-A-T).',
    'Página de Política de Privacidade e LGPD + Aviso Ético OAB.',
    'Na fase de SEO mensal (R$ 1.000/mês, pós-validação): artigos educativos respondendo dúvidas reais de casamento, união estável, alteração de regime de bens e partilha de cotas societárias — conectando organicamente às duas LPs.',
  ],
};

export const MEASUREMENT_PLAN = {
  mainGoal: 'Evoluir de ~8 para 20 consultas qualificadas por mês em 6 meses, com rastreabilidade completa de origem de cada lead e redução do volume de curiosos.',
  setupPrerequisites: [
    'Instalar Google Tag Manager (GTM) como contêiner único de tags.',
    'Configurar eventos de conversão no GA4 já existente (hoje sem eventos).',
    'Ativar Google Search Console e Bing Webmaster Tools (Bing alimenta parte relevante da busca usada por assistentes de IA).',
    'Configurar Meta Pixel (apenas quando houver tráfego/campanha na Meta) e acompanhamento de conversões do Google Ads antes de investir os R$ 1.500/mês.',
    'Padronizar links com parâmetros UTM na bio do Instagram, Google Perfil da Empresa e campanhas pagas.',
  ],
  events: [
    {
      event: 'generate_lead (Conversão Principal)',
      trigger: 'Envio válido do formulário de triagem e agendamento.',
      parameters: 'offer_type (pacto | divorcio), attendance_mode (presencial_cambui | online), traffic_source_utm',
    },
    {
      event: 'cta_click',
      trigger: 'Clique no CTA principal da primeira dobra ou do bloco final.',
      parameters: 'cta_location (hero | solution | final), offer_type',
    },
    {
      event: 'form_start',
      trigger: 'Primeiro foco/interação em qualquer campo do formulário de triagem.',
      parameters: 'offer_type',
    },
    {
      event: 'faq_expand',
      trigger: 'Abertura de uma pergunta frequente (ajuda a identificar quais objeções mais pesam).',
      parameters: 'question_title, offer_type',
    },
    {
      event: 'whatsapp_institutional_click (Secundário, se habilitado)',
      trigger: 'Clique eventual em link de WhatsApp pós-triagem ou rodapé.',
      parameters: 'placement, offer_type',
    },
  ],
  metricsByChannel: [
    {
      metric: 'Taxa de conversão visita -> solicitação qualificada',
      usage: 'Acompanhar separadamente por origem (Google Orgânico, Google Ads, Instagram, Indicação) e por LP.',
    },
    {
      metric: 'Taxa de qualificação (solicitações -> consultas efetivamente agendadas)',
      usage: 'Medida na planilha/CRM: valida se a triagem está reduzindo os ~40% de curiosos atuais.',
    },
    {
      metric: 'Taxa de fechamento (consultas agendadas -> contratos assinados)',
      usage: 'Dado hoje desconhecido pelas sócias; essencial para calcular retorno sobre os R$ 1.500/mês em anúncios.',
    },
    {
      metric: 'Custo por consulta qualificada (Google Ads)',
      usage: 'Só faz sentido avaliar após a página estar no ar, mensurando e com campanhas segmentadas por intenção.',
    },
    {
      metric: 'Desempenho mobile (LCP, INP, CLS no Search Console / PageSpeed)',
      usage: 'Garantir evolução consistente frente à nota atual (~38) do site de 2019.',
    },
  ],
  abTests: [
    {
      id: 'Teste A/B 01',
      variable: 'Título principal da primeira dobra (1 variável)',
      hypothesis:
        'Na LP de Pacto Antenupcial, testar se a Opção 1 (foco amplo em clareza no casamento + menção societária no subtítulo) gera maior taxa de início e envio de formulário do que a Opção 2 (foco mais direto em proteção patrimonial/empresarial).',
      condition:
        'Executar somente após haver volume suficiente de acessos qualificados (ex.: após ativação de Google Ads) e período mínimo consistente para evitar decisões baseadas em ruído estatístico.',
    },
    {
      id: 'Teste A/B 02',
      variable: 'Microcopy de transparência junto ao botão de envio (1 variável)',
      hypothesis:
        'Testar se explicitar no formulário "Consulta inicial particular — condições informadas no retorno em até 24h úteis" (caso a consulta seja paga) reduz ainda mais os curiosos sem derrubar o número absoluto de consultas agendadas.',
      condition: 'Depende da confirmação das sócias sobre a cobrança da consulta inicial e deve ser avaliado na taxa de consultas efetivamente agendadas (CRM), não só no envio do formulário.',
    },
    {
      id: 'Teste A/B 03',
      variable: 'Ordem da seção "Quem conduz seu atendimento" (1 variável)',
      hypothesis:
        'Testar posicionar a apresentação das sócias (com fotos reais e credenciais OAB) logo após a solução, versus após entregáveis/adequação, para verificar impacto na confiança de visitantes vindos de busca fria no Google.',
      condition: 'Avaliar profundidade de rolagem, taxa de `form_start` e `generate_lead` com tráfego comparável.',
    },
  ],
};

export const FINAL_AUDIT = [
  {
    criterion: 'A oferta está compreensível nos primeiros segundos?',
    status: 'Atendido no plano',
    detail: 'Separando em LP de Pacto Antenupcial e LP de Divórcio Consensual, o visitante entende imediatamente o serviço, a região (Campinas/Cambuí e online) e o próximo passo.',
  },
  {
    criterion: 'O público ideal se reconhece na mensagem?',
    status: 'Atendido no plano',
    detail: 'Noivos com ou sem empresa encontram linguagem clara e preventiva; pessoas em divórcio encontram acolhimento, sigilo e foco consensual sem choque emocional.',
  },
  {
    criterion: 'A página tem um objetivo principal?',
    status: 'Atendido no plano',
    detail: 'Sim: solicitar agendamento de consulta inicial qualificada via formulário com triagem.',
  },
  {
    criterion: 'O CTA é claro e coerente?',
    status: 'Atendido no plano',
    detail: 'CTA direto, não mercantilista, com microcopy informando sigilo e retorno em até 24 horas úteis.',
  },
  {
    criterion: 'As afirmações importantes têm provas?',
    status: 'Parcial — pendências sinalizadas',
    detail: 'Usamos apenas provas citadas no briefing (23 avaliações 4,8, 6 anos, 12/8 anos OAB, Comissão OAB, 2 artigos, palestras). Nomes exatos de veículos, OAB/SP e fotos reais foram marcados como [INFORMAÇÃO PENDENTE].',
  },
  {
    criterion: 'Há promessas, números ou garantias sem fundamento?',
    status: 'Zero promessas indevidas',
    detail: 'Nenhuma promessa de resultado judicial, prazo fechado, blindagem absoluta, posicionamento em Google/IA ou depoimento inventado.',
  },
  {
    criterion: 'As objeções principais foram respondidas?',
    status: 'Atendido no plano',
    detail: 'Cobre "vai virar briga?", "medo de exposição", "preciso de advogado no consensual/cartório?", "demora?" e "por que não há tabela de preço no site?".',
  },
  {
    criterion: 'O processo e os próximos passos estão claros?',
    status: 'Atendido no plano',
    detail: 'Fluxo em 4 etapas + explicação explícita do que ocorre após o clique no formulário.',
  },
  {
    criterion: 'A experiência mobile foi considerada?',
    status: 'Atendido no plano',
    detail: 'Layout mobile-first leve, tipografia legível, contraste WCAG AA e alvos de toque confortáveis para substituir o site de nota ~38.',
  },
  {
    criterion: 'A página está preparada para medição?',
    status: 'Plano pronto para implementação',
    detail: 'Mapa de eventos GA4/GTM, captura de UTMs no formulário e métricas de CRM definidos antes de investir em Google Ads.',
  },
  {
    criterion: 'Há informações legais, comerciais ou operacionais pendentes?',
    status: 'Sim — listadas abaixo',
    detail: 'Validação ética final pelas sócias (OAB/Provimento 205/2021), política da consulta inicial, unificação de NAP, números OAB/SP e política de LGPD.',
  },
];

export const ACTION_CHECKLISTS = {
  userMustProvide: [
    'Números de inscrição na OAB/SP da Dra. Helena Almeida, da Dra. Marina Cardoso e registro da sociedade de advogados.',
    'Endereço oficial completo no bairro Cambuí, telefone comercial único e horário de atendimento.',
    'Definição clara se a consulta inicial é paga ou de triagem, e o que está incluído/excluído no escopo de cada serviço.',
    'Dados comerciais internos (mesmo que estimados): ticket médio aproximado e taxa atual de consultas que viram contrato.',
    'Política de Privacidade (LGPD) revisada pelo escritório.',
  ],
  proofsToGather: [
    'Fotos profissionais reais das sócias (já disponíveis) e, se possível, 1 a 2 fotos reais do ambiente de atendimento no Cambuí.',
    'Nome do jornal regional e títulos/datas dos 2 artigos publicados + nome do curso de cerimonialistas onde ministraram palestras.',
    'Nome oficial da Comissão de Direito de Família da subseção local da OAB e período de participação.',
    'Link oficial do Perfil da Empresa no Google após a correção de nome e telefone.',
  ],
  decisionsBeforeLaunch: [
    'Aprovar a arquitetura de 2 landing pages dedicadas (LP 1: Pacto Antenupcial / Regime de Bens; LP 2: Divórcio Consensual) sob o mesmo sistema visual.',
    'Validar juridicamente toda a copy, FAQs (inclusive menção a divórcio consensual com filhos menores / CNJ) e avisos sob o Provimento 205/2021 da OAB.',
    'Definir o fluxo interno de triagem (quem responde em até 24h úteis + planilha estruturada ou CRM simples com registro da origem do lead).',
    'Unificar imediatamente o nome ("Almeida & Cardoso Advogados Associados") e o telefone no Google Perfil da Empresa, site e Instagram.',
  ],
  priorityTestsAfterLaunch: [
    'Validar no GA4/GTM e Search Console que todos os eventos (`generate_lead`, `cta_click`, `form_start`, `faq_expand`) e UTMs estão disparando corretamente antes de ligar o Google Ads.',
    'Acompanhar nos primeiros 30–60 dias o percentual de leads qualificados versus curiosos na planilha/CRM.',
    'Quando houver volume de tráfego suficiente, rodar o Teste A/B 01 (título da primeira dobra na LP de Pacto Antenupcial) e depois o Teste A/B 02 (microcopy de expectativa no formulário).',
    'Analisar quais perguntas da FAQ recebem mais cliques para orientar os primeiros artigos do plano de SEO mensal.',
  ],
};
