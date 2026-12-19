import type { StaticImageData } from "next/image";
import type { L } from "@/lib/i18n/config";

/*
 * Real screens of each project. Systems were captured in a local demo environment seeded
 * with fictitious data (badge "Ambiente de demonstração · Dados fictícios" on every shot);
 * public websites were captured from their live pages. See README > Screenshots.
 */
import barber1 from "@/public/projects/nodumbarber/01-dashboard.webp";
import barber2 from "@/public/projects/nodumbarber/02-agenda.webp";
import barber3 from "@/public/projects/nodumbarber/03-clientes.webp";
import barber4 from "@/public/projects/nodumbarber/04-checkout.webp";
import barber5 from "@/public/projects/nodumbarber/05-relatorios.webp";
import studio1 from "@/public/projects/nodumstudio/01-dashboard.webp";
import studio2 from "@/public/projects/nodumstudio/02-agenda.webp";
import studio3 from "@/public/projects/nodumstudio/03-equipe.webp";
import studio4 from "@/public/projects/nodumstudio/04-estoque.webp";
import studio5 from "@/public/projects/nodumstudio/05-financeiro.webp";
import agenda1 from "@/public/projects/agenda-interna/01-dashboard.webp";
import agenda2 from "@/public/projects/agenda-interna/02-kanban.webp";
import agenda3 from "@/public/projects/agenda-interna/03-tarefa.webp";
import agenda4 from "@/public/projects/agenda-interna/04-tabela.webp";
import agenda5 from "@/public/projects/agenda-interna/05-equipe.webp";
import dre1 from "@/public/projects/painel-dre/01-dashboard.webp";
import dre2 from "@/public/projects/painel-dre/02-comparativo.webp";
import dre3 from "@/public/projects/painel-dre/03-filtros.webp";
import dre4 from "@/public/projects/painel-dre/04-importacao.webp";
import dre5 from "@/public/projects/painel-dre/05-analise.webp";
import trotter1 from "@/public/projects/trotter/01-home.webp";
import trotter2 from "@/public/projects/trotter/02-conteudo.webp";
import trotter3 from "@/public/projects/trotter/03-interna.webp";
import trotter4 from "@/public/projects/trotter/04-mobile.webp";
import helpMultas1 from "@/public/projects/help-multas/01-hero.webp";
import helpMultas2 from "@/public/projects/help-multas/02-conteudo.webp";
import helpMultas3 from "@/public/projects/help-multas/03-conversao.webp";
import helpMultas4 from "@/public/projects/help-multas/04-mobile.webp";
import helpTurbo1 from "@/public/projects/help-turbo/01-home.webp";
import helpTurbo2 from "@/public/projects/help-turbo/02-servicos.webp";
import helpTurbo3 from "@/public/projects/help-turbo/03-metodologia.webp";
import helpTurbo4 from "@/public/projects/help-turbo/04-entregaveis.webp";
import notoria1 from "@/public/projects/notoria/01-home.webp";
import notoria2 from "@/public/projects/notoria/02-projetos.webp";
import notoria3 from "@/public/projects/notoria/03-galeria.webp";
import notoria4 from "@/public/projects/notoria/04-institucional.webp";

export type Shot = { image: StaticImageData; title: L; caption: L };

export const shots = {
  "nodumbarber": [
    { image: barber1, title: { pt: "Painel inicial", en: "Home dashboard" }, caption: { pt: "Faturamento, atendimentos, ticket médio e ocupação do dia, com o resumo do que está acontecendo na barbearia agora.", en: "Revenue, appointments, average ticket and occupancy for the day, with a summary of what is happening in the shop right now." } },
    { image: barber2, title: { pt: "Agenda por barbeiro", en: "Per-barber schedule" }, caption: { pt: "Visão do dia com uma coluna por profissional. O banco de dados impede dois horários sobrepostos para o mesmo barbeiro.", en: "Day view with one column per professional. The database prevents overlapping bookings for the same barber." } },
    { image: barber3, title: { pt: "Ficha do cliente", en: "Client profile" }, caption: { pt: "Histórico de atendimentos, plano ativo com os créditos restantes e conta em aberto do cliente.", en: "Appointment history, active plan with remaining credits and the client's open tab." } },
    { image: barber4, title: { pt: "Checkout com pagamento dividido", en: "Split-payment checkout" }, caption: { pt: "Conclusão do atendimento com o valor dividido entre dinheiro e PIX.", en: "Closing an appointment with the amount split between cash and PIX." } },
    { image: barber5, title: { pt: "Análise financeira", en: "Financial analysis" }, caption: { pt: "Indicadores do período, faturamento diário e comissões por profissional.", en: "Period KPIs, daily revenue and commissions per professional." } },
  ],
  "nodumstudio": [
    { image: studio1, title: { pt: "Painel inicial", en: "Home dashboard" }, caption: { pt: "Faturamento do dia, da semana e do mês, ticket médio, serviços por categoria, planos vendidos e comissões, com o gráfico dos últimos 30 dias.", en: "Revenue for the day, week and month, average ticket, services by category, plans sold and commissions, with a 30-day chart." } },
    { image: studio2, title: { pt: "Agenda da semana", en: "Weekly schedule" }, caption: { pt: "Atendimentos por profissional com status e consumo do plano do cliente, mostrando as sessões restantes.", en: "Appointments per professional with status and plan usage, showing the remaining sessions." } },
    { image: studio3, title: { pt: "Equipe e comissões", en: "Team and commissions" }, caption: { pt: "Cadastro da profissional com comissões padrão para serviços e produtos e percentuais por item.", en: "Professional profile with default commissions for services and products and per-item percentages." } },
    { image: studio4, title: { pt: "Estoque", en: "Inventory" }, caption: { pt: "Produtos separados entre revenda e uso interno, com alerta de estoque baixo.", en: "Products split between resale and internal use, with low-stock alerts." } },
    { image: studio5, title: { pt: "Financeiro", en: "Finance" }, caption: { pt: "Caixa do mês, valores a receber e a pagar e entradas dos últimos 30 dias.", en: "Monthly cash, receivables and payables, and income over the last 30 days." } },
  ],
  "agenda-interna": [
    { image: agenda1, title: { pt: "Painel", en: "Dashboard" }, caption: { pt: "Resumo do dia, indicadores de tarefas em aberto, atrasadas e a vencer, e gráficos da equipe por status e prioridade.", en: "Daily summary, open, overdue and upcoming task KPIs, and team charts by status and priority." } },
    { image: agenda2, title: { pt: "Quadro kanban", en: "Kanban board" }, caption: { pt: "Colunas por etapa, com prioridade, projeto, prazo e responsáveis em cada cartão. As tarefas mudam de etapa arrastando e soltando.", en: "One column per stage, with priority, project, deadline and assignees on every card. Tasks move between stages by drag and drop." } },
    { image: agenda3, title: { pt: "Detalhe da tarefa", en: "Task details" }, caption: { pt: "Projeto, responsáveis, status, prioridade e prazo, com checklist, anexos e links.", en: "Project, assignees, status, priority and deadline, with a checklist, attachments and links." } },
    { image: agenda4, title: { pt: "Gestão em tabela", en: "Table view" }, caption: { pt: "Lista filtrável por responsável, projeto, status, prioridade, recorrência e período, ordenada por prazo.", en: "List filterable by assignee, project, status, priority, recurrence and period, sorted by deadline." } },
    { image: agenda5, title: { pt: "Equipe", en: "Team" }, caption: { pt: "Carga de cada pessoa, com tarefas em aberto, atrasadas e concluídas e o percentual de conclusão.", en: "Each person's workload: open, overdue and completed tasks, with a completion rate." } },
  ],
  "painel-dre": [
    { image: dre1, title: { pt: "Visão geral", en: "Overview" }, caption: { pt: "Receita bruta, lucro líquido, margem, CMV e despesas do período, comparados com o mesmo período do ano anterior, e destaques gerados automaticamente.", en: "Gross revenue, net income, margin, COGS and expenses for the period, compared with the same period last year, plus automatically generated highlights." } },
    { image: dre2, title: { pt: "DRE comparativa", en: "Period comparison" }, caption: { pt: "Demonstração de resultado lado a lado entre dois períodos, com percentual sobre a receita bruta e a variação de cada linha.", en: "Side-by-side income statement for two periods, with the share of gross revenue and the change on every line." } },
    { image: dre3, title: { pt: "Filtros de empresas e períodos", en: "Company and period filters" }, caption: { pt: "Seleção de uma ou várias empresas, de trimestre, semestre, ano ou período personalizado e do tipo de comparação; os indicadores passam a mostrar o consolidado das empresas marcadas.", en: "Pick one or several companies, a quarter, half-year, year or custom range and the comparison type; the KPIs then show the consolidated figures for the selected companies." } },
    { image: dre4, title: { pt: "Importação da DRE", en: "Statement import" }, caption: { pt: "Envio mensal: escolha da empresa e upload de planilhas ou PDFs, lidos pelos rótulos das contas.", en: "Monthly upload: pick the company and send spreadsheets or PDFs, read by their account labels." } },
    { image: dre5, title: { pt: "Tendência e equilíbrio", en: "Trend and break-even" }, caption: { pt: "Projeção dos meses restantes do ano e ponto de equilíbrio com margem de segurança.", en: "Projection for the rest of the year and break-even point with safety margin." } },
  ],
  "trotter": [
    { image: trotter1, title: { pt: "Página inicial", en: "Home page" }, caption: { pt: "A proposta da plataforma e o acesso direto à exploração.", en: "The platform's pitch and a direct way in to exploring." } },
    { image: trotter2, title: { pt: "Categorias", en: "Categories" }, caption: { pt: "Dez categorias, do cartão-postal à farmácia da esquina, com acesso direto à busca.", en: "Ten categories, from landmarks to the corner pharmacy, each leading straight to search." } },
    { image: trotter3, title: { pt: "Explorar por perto", en: "Explore nearby" }, caption: { pt: "Busca a partir da localização do visitante, com raio ajustável, filtros por categoria e resultados no mapa e em lista.", en: "Search from the visitor's location, with an adjustable radius, category filters and results on a map and in a list." } },
    { image: trotter4, title: { pt: "Versão mobile", en: "Mobile version" }, caption: { pt: "Página inicial no celular.", en: "Home page on a phone." } },
  ],
  "help-multas": [
    { image: helpMultas1, title: { pt: "Topo e candidatura", en: "Hero and application" }, caption: { pt: "Proposta da franquia, investimento inicial e o formulário de candidatura já visível.", en: "The franchise pitch, starting investment and the application form right away." } },
    { image: helpMultas2, title: { pt: "Apresentação comercial", en: "Sales presentation" }, caption: { pt: "O ecossistema digital da rede: geração de leads, CRM e programa de indicações.", en: "The network's digital ecosystem: lead generation, CRM and referral program." } },
    { image: helpMultas3, title: { pt: "Conversão", en: "Conversion" }, caption: { pt: "Chamada final com o formulário enviado ao CRM de expansão.", en: "Closing call to action with the form sent to the expansion CRM." } },
    { image: helpMultas4, title: { pt: "Versão mobile", en: "Mobile version" }, caption: { pt: "Formulário de candidatura no celular.", en: "Application form on a phone." } },
  ],
  "help-turbo": [
    { image: helpTurbo1, title: { pt: "Página inicial", en: "Home page" }, caption: { pt: "Proposta da empresa com uma ilustração de leads chegando de diferentes canais.", en: "The company's pitch with an illustration of leads arriving from different channels." } },
    { image: helpTurbo2, title: { pt: "Serviços", en: "Services" }, caption: { pt: "As quatro frentes: aquisição, marca e conteúdo, relacionamento e inteligência.", en: "The four fronts: acquisition, brand and content, relationship and intelligence." } },
    { image: helpTurbo3, title: { pt: "Metodologia", en: "Method" }, caption: { pt: "Etapas do trabalho, do diagnóstico à gestão contínua.", en: "The stages of the work, from diagnosis to ongoing management." } },
    { image: helpTurbo4, title: { pt: "Entregáveis", en: "Deliverables" }, caption: { pt: "O que o cliente recebe: relatório mensal, dashboard por canal, áudio no WhatsApp e reunião de resultados.", en: "What clients receive: monthly report, per-channel dashboard, WhatsApp audio summary and results meeting." } },
  ],
  "notoria": [
    { image: notoria1, title: { pt: "Página inicial", en: "Home page" }, caption: { pt: "Abertura em tela cheia com um projeto em destaque.", en: "Full-screen opening with a featured project." } },
    { image: notoria2, title: { pt: "Portfólio", en: "Portfolio" }, caption: { pt: "Índice de 16 projetos com filtros por categoria.", en: "Index of 16 projects with category filters." } },
    { image: notoria3, title: { pt: "Página do projeto", en: "Project page" }, caption: { pt: "Descrição, categoria e galeria de imagens de cada projeto.", en: "Description, category and image gallery for each project." } },
    { image: notoria4, title: { pt: "Sobre o escritório", en: "About the studio" }, caption: { pt: "Página institucional com a história e o perfil do escritório, com as fotos do próprio site.", en: "About page with the studio's story and profile, using the site's own photos." } },
  ],
} satisfies Record<string, Shot[]>;
