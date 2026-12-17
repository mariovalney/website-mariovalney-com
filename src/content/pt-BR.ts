import type { SiteContent } from '@/content/types'

/**
 * Copy in Brazilian Portuguese. Written from the LinkedIn profile and from numbers checked at
 * wordpress.org, in first person and without a single claim that cannot be verified at the link
 * next to it.
 */
export const ptBR: SiteContent = {
  locale: 'pt-BR',

  meta: {
    title: 'Mário Valney | Sistemas corporativos, integrações e IA',
    description:
      'Fundador e CTO. Implemento, customizo e integro sistemas corporativos: ERP, CRM, wiki interna e IA. Cerca de 15 anos de experiência com desenvolvimento.',
  },

  hero: {
    name: 'Mário Valney',
    role: 'Fundador e CTO',
    tagline: 'Implemento, customizo e integro sistemas corporativos: ERP, CRM, wiki interna e IA.',
  },

  about: {
    id: 'sobre',
    heading: 'Sobre',
    paragraphs: [
      'Tenho cerca de 15 anos de experiência com desenvolvimento. Passei os últimos cinco em soluções corporativas, inclusive na liderança de uma área de projetos e processos.',
      'Hoje trabalho em um ecossistema com ERP, CRM e wiki interna para uma empresa de marketing e publicidade. Implemento e customizo esses sistemas, construo as integrações e automações entre eles e os conecto a assistentes de IA por MCP (Model Context Protocol).',
      'Levo o custo em conta nas decisões técnicas. Para fazer isso melhor, estudei gestão estratégica de TI na FGV, gerência de projetos alinhada ao PMI, e matemática financeira, contabilidade e análise de viabilidade econômica de projetos na Saint Paul.',
      'Continuo escrevendo código. Contribuo com o WordPress desde 2012 e curso pós-graduação em engenharia de software para IA aplicada.',
      'Também sou piloto privado.',
    ],
  },

  cases: {
    id: 'projetos',
    heading: 'Projetos',
    labels: { problem: 'Problema', solution: 'O que fiz', outcome: 'O que mudou' },
    entries: [
      {
        period: '2026',
        title: 'Login único e API para o ecossistema',
        problem:
          'Cada aplicação interna precisava resolver login, recuperação de senha e permissões por conta própria.',
        solution:
          'Desenhei um SSO sobre o authorization code do OAuth 2.0 e uma API administrativa com permissões por aplicação, agência e cliente. Cada endpoint está documentado na wiki, em sincronia com o código, e um pacote para Next.js implementa o login nas aplicações novas.',
        outcome:
          'Uma aplicação nova entra no ecossistema consumindo um contrato documentado, sem reimplementar autenticação.',
        tags: ['SSO', 'OAuth 2.0', 'APIs', 'Next.js', 'Documentação'],
      },
      {
        period: '2026',
        title: 'Dados e sistemas da empresa no Claude por MCP',
        problem:
          'Os dados de audiência, população e mídia exterior estavam no datalake, ao alcance de quem escreve SQL.',
        solution:
          'Conectei o datalake, a wiki, o gerenciador de tarefas e o monitoramento ao Claude como conectores MCP, junto com ferramentas para notificar no Teams e enviar documentos para assinatura. As ferramentas do datalake são workflows n8n atrás de um proxy de autenticação, escritas segundo um padrão de nome e descrição que documentei para o Claude escolher a certa.',
        outcome:
          'Quem não programa pergunta ao Claude em português e recebe a resposta a partir dos dados oficiais, com o dicionário de dados definindo o que cada coluna significa.',
        tags: ['MCP', 'Claude', 'n8n', 'PostgreSQL', 'Datalake'],
      },
      {
        period: '2026',
        title: 'Desenvolvimento com agentes de IA',
        problem:
          'Agentes de IA escrevem código mais rápido do que alguém consegue revisar, e sem instruções do projeto repetem os mesmos erros.',
        solution:
          'Escrevi uma skill que audita um repositório e monta a camada de instruções para o Claude Code (CLAUDE.md, convenções e skills por projeto), e uma extensão do VS Code para aprovar ou rejeitar cada mudança do agente, separada do stage do git.',
        outcome:
          'Os repositórios trazem as próprias regras para o agente, e o que ele mudou é revisado mudança por mudança antes do commit.',
        tags: ['Claude Code', 'Agentes de IA', 'Skills', 'VS Code', 'TypeScript'],
      },
    ],
  },

  experience: {
    id: 'experiencia',
    heading: 'Experiência',
    entries: [
      {
        period: 'jul 2026 até agora',
        title: 'Fundador e CTO',
        description: [
          'Implemento, customizo e desenvolvo soluções em um ecossistema com ERP, CRM e wiki interna. Cuido também das integrações entre os sistemas, das automações, dos fluxos de desenvolvimento de software e do acesso de assistentes de IA por MCP.',
        ],
        tags: ['ERP', 'CRM', 'Integrações', 'Automação', 'IA', 'MCP'],
      },
      {
        period: 'out 2021 - jul 2026',
        title: 'IT Manager',
        company: 'Securitizadora',
        description: [
          'Responsável pela operação de TI, pelo time de desenvolvimento e pela área de projetos e processos, em São Paulo, por quase cinco anos.',
        ],
        tags: [
          'Liderança de time',
          'Operações de TI',
          'Gestão de projetos',
          'Desenvolvimento de software',
          'IA',
        ],
      },
      {
        period: 'set 2016 - set 2021',
        title: 'Vizir Software Studio',
        roles: [
          { role: 'Project Manager', period: 'mai 2020 - set 2021' },
          { role: 'Software Engineer', period: 'set 2016 - mai 2020' },
        ],
        description: [
          'De dois a três times de desenvolvimento ao mesmo tempo, respondendo por escopo, prazo e orçamento. Também fui product owner, refinando e descobrindo funcionalidades com o cliente.',
          'Antes disso, quase quatro anos como desenvolvedor fullstack, com Docker, AWS, Terraform, Magento e WordPress, em Java, PHP, TypeScript, JavaScript e Ruby.',
          'Entre os clientes: Avon (Natura &Co), Onyx Card e Grupo JCPM.',
        ],
        tags: [
          'Gestão de projetos',
          'Product owner',
          'Métodos ágeis',
          'PHP',
          'TypeScript',
          'AWS',
          'Docker',
        ],
      },
      {
        period: 'jul 2013 - jun 2015',
        title: 'Front-End Developer',
        company: 'O POVO',
        description: ['Front-end dos produtos digitais do grupo de comunicação, em Fortaleza.'],
        tags: ['Front-end', 'JavaScript', 'CSS'],
      },
      {
        period: 'fev 2008 - jan 2012',
        title: 'Cadete Aviador',
        company: 'Força Aérea Brasileira',
        description: [
          'Quatro anos de formação, em Barbacena e Pirassununga, como chefe de elemento.',
        ],
        tags: ['Aviação', 'Liderança'],
      },
    ],
  },

  projects: {
    id: 'open-source',
    heading: 'Open Source',
    entries: [
      {
        name: 'Agent Code Review',
        description:
          'Extensão do VS Code para aprovar ou rejeitar, uma a uma, as mudanças que um agente de IA fez no código, separada do stage do git. Funciona com qualquer agente, porque compara os arquivos com o último commit.',
        url: 'https://github.com/mariovalney/vscode-agent-code-review',
        tags: ['Agentes de IA', 'VS Code', 'TypeScript'],
      },
      {
        name: 'Outlook Attachments MCP',
        metric: '21 ferramentas',
        description:
          'Servidor MCP remoto e multiusuário para Microsoft 365, derivado do outlook-assistant. Cada pessoa entra com a própria conta Microsoft e o Claude lê e-mails, anexos, agenda e contatos pelo Microsoft Graph, sem nada guardado no servidor.',
        url: 'https://github.com/mariovalney/outlook-attachments-mcp',
        tags: ['MCP', 'OAuth', 'Microsoft Graph'],
      },
      {
        name: 'CF7 to Webhook',
        metric: '30 mil instalações ativas',
        description:
          'Envia os formulários do Contact Form 7 para qualquer webhook, inclusive Zapier e serviços parecidos. Está no diretório oficial de plugins do WordPress, com 53 avaliações, todas de cinco estrelas.',
        url: 'https://wordpress.org/plugins/cf7-to-zapier/',
        tags: ['WordPress', 'PHP'],
      },
      {
        name: 'Core do WordPress',
        metric: '4 versões',
        description:
          'Código aceito no core e creditado nas versões 4.7, 4.9, 5.1 e 5.5. Junto disso, tradução, suporte e palestra em WordCamp desde 2012.',
        url: 'https://profiles.wordpress.org/mariovalney/',
        tags: ['Open source', 'WordPress'],
      },
    ],
  },

  privacy: {
    meta: {
      title: 'Política de Privacidade · Mário Valney',
      description:
        'O que este site coleta: audiência agregada pelo Plausible, sem cookies, e apenas os dados necessários onde existe login.',
    },
    linkLabel: 'Privacidade',
    heading: 'Política de Privacidade',
    updated: 'Atualizada em setembro de 2026',
    intro: [
      'Este site é estático: não tem banco de dados, não cria sessão e não pede cadastro para ser lido. Ainda assim, navegar por aqui gera alguns dados, e esta página diz quais são, por que existem e o que você pode pedir sobre eles.',
      'O texto vale para mariovalney.com e para os projetos que eu publico sob este domínio. Quando um projeto tiver regra própria, ela fica na página dele e prevalece sobre esta.',
    ],
    sections: [
      {
        heading: 'Quem trata os dados',
        paragraphs: [
          'Mário Valney, pessoa física, responsável por este site e pelos projetos publicados nele. Pedidos sobre dados pessoais chegam pelo e-mail no fim desta página.',
        ],
      },
      {
        heading: 'O que é coletado na navegação',
        paragraphs: [
          'Somente medição de audiência, em números agregados. Nada disso identifica você individualmente e não existe perfil de visitante.',
        ],
        items: [
          'Endereço acessado e horário do acesso',
          'Origem da visita, ou seja, o site ou a busca que trouxe você até aqui',
          'País, derivado do endereço IP no momento do acesso',
          'Tipo de dispositivo, sistema operacional e navegador',
        ],
      },
      {
        heading: 'Analytics',
        paragraphs: [
          'A medição usa o Plausible Analytics em instância própria, hospedada por mim. Os números ficam comigo e não são enviados a redes de anúncios nem a corretores de dados.',
          'O Plausible não grava cookies e não cria identificador persistente do visitante. O endereço IP é usado apenas para derivar o país e não é armazenado.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'Este site não grava cookies próprios nem de terceiros, e por isso não exibe banner de consentimento: não há o que consentir. Se um projeto publicado aqui precisar de cookie, será o estritamente necessário para manter você conectado, e estará descrito na página do projeto.',
        ],
      },
      {
        heading: 'Login e conta',
        paragraphs: [
          'Nem todo projeto tem login. Onde tiver, eu coleto apenas o necessário para autenticar e falar com você: em geral o e-mail e o nome, recebidos do provedor de identidade quando você escolhe entrar com o Google.',
          'Sua senha nunca passa por mim, e o acesso pedido ao provedor se limita ao perfil básico e ao e-mail. Contatos, arquivos e agenda ficam de fora.',
        ],
      },
      {
        heading: 'Por que os dados são tratados',
        paragraphs: [
          'A audiência agregada existe para eu entender o que é lido e o que precisa melhorar, com base no legítimo interesse previsto na LGPD.',
          'Os dados de login existem para criar e manter a sua conta, com base na execução do contrato de uso do serviço, e para cumprir obrigação legal quando houver.',
        ],
      },
      {
        heading: 'Compartilhamento',
        paragraphs: [
          'Não vendo, não alugo e não troco dados pessoais. O compartilhamento se limita aos prestadores que sustentam a operação, como hospedagem e provedor de identidade, e às autoridades quando houver ordem legal.',
        ],
      },
      {
        heading: 'Por quanto tempo os dados ficam',
        paragraphs: [
          'As estatísticas agregadas ficam guardadas enquanto servirem para comparar períodos. Dados de conta duram enquanto a conta existir e são apagados depois, salvo o que a lei obrigar a manter.',
        ],
      },
      {
        heading: 'Seus direitos',
        paragraphs: [
          'A LGPD garante confirmação do tratamento, acesso, correção, anonimização, portabilidade, eliminação e revogação do consentimento. Para exercer qualquer um deles, basta escrever para o e-mail abaixo. Respondo em até 15 dias.',
        ],
      },
      {
        heading: 'Segurança',
        paragraphs: [
          'O site é servido apenas por HTTPS. Onde existe login, a autenticação fica com o provedor de identidade, o que evita guardar senha aqui.',
        ],
      },
      {
        heading: 'Alterações',
        paragraphs: [
          'Esta política pode mudar. A data no topo indica a última revisão, e o histórico completo das mudanças é público no repositório do site.',
        ],
      },
    ],
    contact: {
      heading: 'Contato',
      paragraph: 'Dúvida, pedido sobre seus dados ou correção nesta página:',
      email: 'mariovalney@gmail.com',
    },
    backLabel: 'Voltar para a página inicial',
  },

  socials: [
    { label: 'GitHub', href: 'https://github.com/mariovalney', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mariovalney/', icon: 'linkedin' },
  ],

  contact: {
    label: 'E-mail:',
    email: 'contato@mariovalney.com',
  },

  ui: {
    navLabel: 'Seções desta página',
    skipToContent: 'Ir direto ao conteúdo',
    languageSwitch: 'Read this page in English',
  },
}
