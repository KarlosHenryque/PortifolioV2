# Portfólio — Karlos Henryque Pereira

Portfólio pessoal com cena 3D interativa, animações guiadas por scroll e microinterações.

**Stack:** Vite · React · TypeScript · Three.js (@react-three/fiber, drei, postprocessing) · GSAP + ScrollTrigger · Lenis · Tailwind CSS v4 · Netlify.

## Como rodar

Requer Node 20+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera dist/ (checa tipos antes)
npm run preview   # serve o build localmente
npm run lint      # ESLint
npm run format    # Prettier
```

## Editar o conteúdo

Todo o texto fica em **`src/data/content.ts`**: navegação, hero, sobre, habilidades, projetos, experiências, contato e links sociais. Os componentes só leem esse arquivo.

- **Projeto novo:** adicione um item em `projects.items`. Campos opcionais: `demo` (link do deploy, mostra o botão "Ver online") e `featured: true` (card grande).
- **Experiência:** adicione em `experience.items`. Campos opcionais: `atual: true` (badge "Atual") e `tags` (tecnologias).
- **Habilidade:** adicione em `skills.main` ou `skills.secondary` com `name`, `color` e `icon` (de [react-icons](https://react-icons.github.io/react-icons/)). Ela entra na lista e na esfera 3D.

### Imagens

1. Coloque o arquivo original em `src-images/` (PNG/JPG).
2. Rode `npm run images`: gera AVIF e WebP em 480 e 960 px em `public/img/`, além da imagem de compartilhamento (`og-image.png`) e dos favicons.
3. Use o nome do arquivo, sem extensão, no campo `image` do `content.ts`.

## Estrutura

```
src/
  data/content.ts        conteúdo do site
  sections/              Hero, About, Skills, Projects, Experience, Contact
  components/layout/     Header, MobileMenu, SocialSidebar, Footer, ScrollTop, Loader, Cursor, Backdrop
  components/ui/         RevealText, Magnetic, useTilt, Typewriter, Picture, SectionHeader
  scenes/                BackgroundScene (canvas fixo: núcleo + partículas), SkillsCloud, Effects (bloom)
  lib/                   motion (GSAP/Lenis), device (reduced motion / modo leve), loadState, useInView
scripts/optimize-images.mjs
```

## Desempenho e acessibilidade

- A cena 3D é carregada sob demanda, depois do HTML (`React.lazy` + `requestIdleCallback`).
- Em celular ou máquina modesta: menos partículas, sem transmissão nem bloom, DPR menor. O `PerformanceMonitor` também reduz a qualidade se o FPS cair.
- A nuvem de skills só renderiza enquanto está visível na tela.
- `prefers-reduced-motion`: sem smooth scroll, sem rotações automáticas nem animações de entrada. A cena 3D renderiza um único quadro estático.
- O 3D é decorativo (`aria-hidden`). Todo o conteúdo existe em HTML semântico, o menu mobile usa `<dialog>` (Esc e foco preso) e há link "Pular para o conteúdo".

## Deploy no Netlify

O `netlify.toml` já define o build (`npm run build`, pasta `dist`) e os headers de cache.

1. Suba este projeto para um repositório no GitHub.
2. No Netlify: **Site configuration → Build & deploy → Link repository** (ou crie um site novo a partir do repositório). O site atual `devkarlosportifolio` pode ser religado ao novo repositório para manter a URL.

Se a URL mudar, atualize `site.url` em `content.ts`, as tags `og:*` / `canonical` no `index.html`, `public/robots.txt` e `public/sitemap.xml`.
