# Alemão Joias — Landing Page

Landing page "Joias Sob Medida" da **Alemão Joias** (Itabaiana - SE), inspirada na página
sob medida da Joalheria Paulista, com foco em animações e microinterações.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | **Next.js 16** (App Router, Turbopack) + React 19 + TypeScript |
| Estilo | **Tailwind CSS v4** (tokens em `src/app/globals.css`) |
| Componentes | **shadcn/ui** — Button (com variantes da marca), Card, Badge, Sheet, Accordion, Avatar, Tooltip, Separator |
| Animação de scroll / timelines | **GSAP** + ScrollTrigger + SplitText (`@gsap/react` → `useGSAP`) |
| Microinterações / UI | **Motion** (`motion/react`) |
| Smooth scroll | **Lenis**, sincronizado ao ticker do GSAP |

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção (página 100% estática)
npm run start
```

Defina `NEXT_PUBLIC_SITE_URL` (ex.: `https://alemaojoias.com.br`) para as imagens de Open Graph.

## Onde editar o conteúdo

| O quê | Arquivo |
| --- | --- |
| Telefone, WhatsApp, endereço, horários, Instagram, nota | `src/config/business.ts` |
| Jornada, coleções, avaliações, FAQ, destaques, menu | `src/config/content.ts` |
| Ordem/inclusão das seções | `src/components/sections/registry.ts` |
| Cores, fontes, animações CSS | `src/app/globals.css` |
| Variantes de botão da marca | `src/components/ui/button.tsx` (`gold`, `outline-gold`, `link-gold`) |
| Imagens | `public/images/` |

## Divisão GSAP × Motion

- **GSAP** — tudo que depende do scroll ou de timelines: preloader, intro do hero, SplitText dos títulos,
  galeria horizontal fixada (pin + `containerAnimation`), linha de progresso da jornada, parallax,
  inclinação/skew das faixas por velocidade de scroll, anéis do CTA e texto gigante do rodapé.
- **Motion** — interações de componente: reveals na viewport, botões magnéticos, cards 3D com tilt,
  cursor personalizado, header que esconde/mostra, contadores, troca de imagens com `AnimatePresence`.

## Arquitetura (SOLID)

```
src/
├─ app/                 # layout.tsx (fontes, metadata, JSON-LD), page.tsx (Server Component), globals.css
├─ domain/              # Tipos/contratos puros
├─ config/              # Dados do negócio e conteúdo editorial
├─ services/
│  ├─ contact/          # MessageLinkBuilder / CallLinkBuilder / LocationLinkBuilder + implementações
│  └─ scroll/           # Scroller → LenisScroller | NativeScroller
├─ providers/           # Injeção de dependências (Services, Scroll, Intro) + AppProviders
├─ lib/                 # gsap.ts (registro único de plugins), utils.ts (cn)
├─ hooks/
└─ components/
   ├─ ui/               # shadcn/ui
   ├─ motion/           # Primitivas: Reveal, SplitReveal, ImageReveal, Magnetic, TiltCard, CountUp, Marquee...
   ├─ shared/           # CtaLink, SectionHeading, StarRating, BrandIcons
   ├─ effects/          # Preloader, CustomCursor, ScrollProgress
   ├─ layout/           # Header, MobileMenu (Sheet), Footer, FloatingWhatsApp
   └─ sections/         # hero, marquee, about, journey, collections, reviews, faq, visit, final-cta + registry
```

- **S** — cada módulo tem uma responsabilidade (ex.: `WhatsAppLinkBuilder` só monta URLs do WhatsApp).
- **O** — seções, variantes de botão e presets de animação são registros/dados; estender não altera quem consome.
- **L** — `LenisScroller` e `NativeScroller` são intercambiáveis (o nativo é usado com *reduced motion*).
- **I** — interfaces pequenas e props enxutas.
- **D** — componentes dependem de abstrações injetadas pelos providers; só `factory.ts` conhece as implementações.

## Acessibilidade e performance

- Respeita `prefers-reduced-motion` (Lenis, partículas, cursor, pin horizontal e scrubs são desativados).
- `next/image` (AVIF/WebP, `sizes`, hero com `preload`), `next/font` auto-hospedado.
- Partículas em canvas pausam fora da tela.
- Dados estruturados `JewelryStore` (schema.org) para SEO local.
