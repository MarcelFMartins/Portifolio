# Marcel Martins — Portfólio

Portfólio bilíngue (PT-BR / EN) de Marcel Ferreira Martins — Desenvolvedor de Soluções Digitais | AI-First Developer.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm start        # serve o build
```

## Onde editar o conteúdo

Nenhum texto fica dentro dos componentes. Tudo está em `lib/`:

| Arquivo | Conteúdo |
|---|---|
| `lib/i18n/dictionaries.ts` | Textos de interface em PT e EN (hero, sobre, títulos, botões, modais, rodapé) |
| `lib/content/profile.ts` | Nome, contatos, links, URL do site e caminho do currículo |
| `lib/content/projects.ts` | Os 8 projetos em destaque (ordem, textos, participação, stack, links, tamanho no Bento) |
| `lib/content/shots.ts` | Telas de cada projeto, com título e legenda em PT/EN (galeria do modal) |
| `lib/content/archive.ts` | "Outros trabalhos" |
| `lib/content/expertise.ts` | Especialidades, ferramentas de IA, tecnologias de programação e infraestrutura |
| `lib/content/career.ts` | Experiência, formação, cursos e idiomas |

Campos traduzíveis usam o formato `{ pt: "...", en: "..." }`.

### Repositórios privados

Em `projects.ts` / `archive.ts`, cada repositório tem `visibility: "public" | "private"`. Os privados aparecem como
"Repositório privado", sem link (evita 404 para visitantes). Se tornar um repositório público, troque para `"public"`.

### Screenshots

As telas dos projetos ficam em `public/projects/<slug>/NN-nome.webp` (1600 px de largura, WebP) e são listadas, com
título e legenda, em `lib/content/shots.ts`. São importadas estaticamente, então o Next gera tamanhos responsivos,
placeholder blur e dimensões fixas (sem layout shift). As imagens do arquivo continuam em `public/projects/*.webp`.

- **Sistemas** (NodumBarber, NodumStudio, Agenda Interna, Painel DRE): capturas reais de cada aplicação rodando em um
  ambiente de demonstração local, com banco próprio e dados fictícios desde a origem (nada vem de produção). Toda
  captura tem o selo "Ambiente de demonstração · Dados fictícios", e o modal avisa isso abaixo da galeria (`demo: true`).
- **Sites públicos** (Trotter, Help Multas Franquias, Help Turbo, Notória): capturas das páginas publicadas.

Ao adicionar uma tela: salve o arquivo no padrão acima, importe em `shots.ts` e escreva título e legenda descrevendo
apenas o que a tela mostra.

### Currículo

`public/documents/curriculo.pdf` é o PDF original, sem alterações. Para atualizar, substitua o arquivo e gere a prévia
usada no celular (`public/documents/curriculo-preview.webp`, primeira página ~900px de largura).

## Idiomas

- `/` serve português e `/en` serve inglês (páginas estáticas geradas por `app/[lang]`).
- `middleware.ts`, na primeira visita a `/`: navegador `en*` → `/en`; `pt*` ou qualquer outro idioma → português.
- A escolha manual no seletor PT | EN grava o cookie `lang` (e `localStorage`) e passa a ter prioridade sobre a detecção.
- `/pt` redireciona para `/`.

## Animações e desempenho

- A entrada da Hero é CSS puro; GSAP/ScrollTrigger são carregados em tempo ocioso, e Lenis só em desktop com mouse.
- Um script no `<head>` define `html[data-motion]`: `full`, `lite` (economia de dados, rede lenta, pouca memória) ou
  `off` (`prefers-reduced-motion`). Com `off` nenhuma biblioteca de animação é carregada.
- Só anima `transform`/`opacity`; o conteúdo nunca depende de JavaScript para aparecer.
- Modais (projeto, currículo, contato) usam `<dialog>` nativo e são carregados sob demanda.

## Estrutura

```
app/[lang]/        layout (metadados, fontes, JSON-LD), página, 404
app/               ícones, sitemap, robots, estilos globais (tokens do design system em @theme)
components/layout  menu flutuante, seletor de idioma, rodapé
components/sections  uma seção por arquivo
components/modals  projeto, currículo, contato + ModalProvider
components/motion  MotionController (GSAP, ScrollTrigger, Lenis)
components/ui      Dialog, ícones, títulos
lib/               conteúdo e i18n
public/            screenshots, currículo, og.png
```

## Deploy na Vercel

Importe o repositório em [vercel.com/new](https://vercel.com/new) — não há variáveis de ambiente. Em *Settings → Domains*,
aponte `www.marcelmartins.site` (é a URL canônica configurada em `lib/content/profile.ts`).
