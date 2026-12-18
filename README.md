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
| `lib/content/projects.ts` | Os 8 projetos em destaque (ordem, textos, stack, links, imagens, tamanho no Bento) |
| `lib/content/archive.ts` | "Outros trabalhos" |
| `lib/content/expertise.ts` | Especialidades AI-First, AI Toolkit e stack por categoria |
| `lib/content/career.ts` | Experiência, formação, cursos e idiomas |

Campos traduzíveis usam o formato `{ pt: "...", en: "..." }`.

### Repositórios privados

Em `projects.ts` / `archive.ts`, cada repositório tem `visibility: "public" | "private"`. Os privados aparecem como
"Repositório privado", sem link (evita 404 para visitantes). Se tornar um repositório público, troque para `"public"`.

### Screenshots

Ficam em `public/projects/*.webp` e são importadas estaticamente em `projects.ts` / `archive.ts` (o Next gera
tamanhos responsivos e placeholder blur). Para trocar uma imagem, substitua o arquivo mantendo o nome — de preferência
WebP, 1920×1200 (16:10).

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
