# WORKLOG — Prime Force Experience V3

Data: 2026-07-13  
Status: deploy e QA de produção concluídos; pendências externas registradas.

## Escopo travado

Revisão premium e incremental do site Prime Force atual. Não refatorar do zero, não trocar design aprovado, não inventar dados, preços, planos, avaliações, benefícios, telefone ou WhatsApp.

## Pacote lido

- `docs/11-RESTRICOES-NAO-REFATORAR.md`
- `docs/01-AUDITORIA-EXECUTIVA.md`
- `docs/02-AUDITORIA-PAGINA-A-PAGINA.md`
- `docs/03-DESIGN-SYSTEM-MOTION.md`
- `docs/04-GALERIA-MODAL-PREMIUM.md`
- `docs/05-HERO-VIDEO-LOGO.md`
- `docs/06-MAPA-DE-FOTOS.md`
- `docs/07-SEO-CONVERSAO.md`
- `docs/08-PERFORMANCE-PAGESPEED.md`
- `docs/09-QA-RELEASE-GATES.md`
- `docs/10-BACKLOG-PRIORIZADO.md`
- `docs/12-REFERENCIAS-21STDEV.md`
- `data/page-media-map.json`
- `data/media-manifest.json`
- `data/media-manifest.csv`
- `data/missing-media-shot-list.csv`
- componentes de hero, galeria, tokens e formulário.

## Baseline pré-edição

- Commit de segurança: `47fb0f7 chore: baseline before prime force v3 sitewide upgrade`
- Inventário: `outputs/qa/v3-baseline/route-inventory.json`
- Screenshots baseline: `outputs/qa/v3-baseline/*.png`
- Rotas reais inventariadas:
  - `/`
  - `/index.html`
  - `/home.html`
  - `/home-mobile.html`
  - `/estrutura.html`
  - `/modalidades.html`
  - `/planos.html`
  - `/sobre.html`
  - `/contato.html`
  - `/agendar-visita.html`

## Observações do inventário

- Home, `/` e `index.html` já usam a identidade aprovada pós-upgrade.
- Páginas internas ainda usam Tailwind CDN/Material Symbols e têm header/footer antigos.
- `contato.html` e `agendar-visita.html` têm formulários, mas o agendamento simulava sucesso com `setTimeout`.
- Não havia `politica-de-privacidade.html`.
- Não havia WhatsApp validado no código.

## Dados validados externamente

- CNPJá: `primeforceacademia@gmail.com`, `(62) 9810-0444`, Rua VI 2, 208, Conj Vera Cruz, Goiânia/GO.
- Instagram em resultado público: musculação, spinning, espaço kids; horários Seg–Sex 5h–22h, Sáb 8h–16h, Dom 8h–12h.

## Checklist por rota

- [x] Home / `/` / `home.html` / `index.html`: hero V3, logo/text motion, galeria, 360 sob demanda, SEO, performance.
- [x] `estrutura.html`: tour editorial, múltiplas fotos, 360 sob demanda, header/footer V3.
- [x] `modalidades.html`: coleções por modalidade, modal filtrado, CTAs contextuais sem inventar benefícios.
- [x] `planos.html`: sem preços fictícios; consultivo; CTAs reais.
- [x] `sobre.html`: prova social real, sem história/equipe inventada.
- [x] `contato.html`: contato real, mapa/rota, formulário com endpoint real.
- [x] `agendar-visita.html`: formulário sem simulação, labels/name/autocomplete, consentimento, endpoint.
- [x] `politica-de-privacidade.html`: LGPD enxuta com dados reais.
- [x] `home-mobile.html`: preservada como rota real/legada e alinhada à experiência principal sem remover a rota.

## Implementado

- Assets V3 copiados para `outputs/prime-force-vercel-deploy/assets/v3/`.
- Vídeo `hero-prime-force-8s.mp4` aplicado como hero desktop com poster imediato, sem áudio, lazy/deferred e desativado em mobile/reduced-motion.
- Logo real aplicada no header, footer e hero com animação HTML/CSS sutil.
- Páginas reais normalizadas para header/footer V3, menu mobile, SEO local, JSON-LD, canonicals, favicon e política de privacidade.
- Galeria premium acessível com modal nativo, teclado, Escape, setas, swipe, miniaturas, zoom, lazy loading e retorno de foco.
- Tour 360 sob demanda via Pannellum carregado apenas após clique.
- Formulários de contato/agendamento com endpoint `/api/leads/visit`; validação de campos obrigatórios e consentimento.
- Imagens aplicadas conforme manifest/mapa; cards usam thumbnails e o modal usa full.
- Removidos Tailwind CDN e Material Symbols das páginas reais geradas.

## Gates finais obrigatórios

- [x] Dry-run Vercel no projeto correto: `prime-force-stitch-preview`, scope `georanking`.
- [x] Links internos/assets: 10 páginas, zero links/assets faltantes.
- [x] Formulários: campos, consentimento, endpoint e handler testados.
- [x] Galeria: teclado, Escape, swipe, zoom, miniaturas, retorno de foco.
- [x] 360 sob demanda.
- [x] Reduced motion sem carregar fontes de vídeo.
- [x] Responsividade 1440×900, 1024×768, 390×844, 360×800: 44 capturas sem overflow/404/console error.
- [x] Lighthouse local Home desktop: 100/100/100/100.
- [x] Lighthouse local Home mobile: 97/100/100/100.
- [x] Deploy produção.
- [x] QA produção: rotas, endpoint, Lighthouse e links.
- [x] `HANDOFF_PRIME_FORCE_V3.md` com evidências finais.

## Deploy produção

- URL final: `https://prime-force-stitch-preview.vercel.app`
- Deployment: `https://prime-force-stitch-preview-9luf9a34l-georanking.vercel.app`
- Deployment id: `dpl_85gcUPvt3PSxpEooCC5CTCTdqi98`
- Commit funcional pré-deploy: `82358e6 feat: apply prime force experience v3`

## QA produção

- Rotas desktop/mobile: 22 checks, zero 404, zero erro de console, zero overflow.
- Interações: menu mobile, galeria, Escape, setas e tour 360 aprovados.
- Endpoint produção `/api/leads/visit`: `POST` QA retornou `{ "ok": true }`.
- Lighthouse produção desktop: 100 / 100 / 100 / 100.
- Lighthouse produção mobile: 100 / 100 / 100 / 100.

## Pendências/riscos reais

- WhatsApp: foi usado o telefone público `(62) 9810-0444` como `wa.me/556298100444`, mas não há confirmação independente de que o número aceite WhatsApp. Precisa validação do cliente para considerar 100% real.
- Formulário: o endpoint é real e salva/loga em função Vercel; para envio operacional à equipe é preciso configurar `LEAD_WEBHOOK_URL` no projeto Vercel ou integrar provedor de e-mail/CRM.

## Rodada incremental — revisão sênior GPT

- [x] Revisão recebida em `attachments/92d0374f.../pasted-text.txt` lida e comparada com o V3 atual.
- [x] Confirmado que a auditoria citava resíduos de versões antigas; o output V3 atual já não continha Tailwind CDN, Material Symbols, placeholders `[WHATSAPP]` ou formulários simulados.
- [x] Aplicados ajustes incrementais ainda relevantes:
  - canonical da home unificado para `/` em `home.html`, `index.html` e `home-mobile.html`;
  - `BreadcrumbList` nas rotas internas;
  - `robots.txt`, `sitemap.xml` e headers de cache de assets em `vercel.json`;
  - menu mobile com `aria-controls`, retorno de foco, Escape e trap de Tab/Shift+Tab;
  - formulários com honeypot, UTM/page URL no payload, foco no status e mensagem de erro sem apagar dados;
  - endpoint `/api/leads/visit` com honeypot, metadados de origem e UTM;
  - política de privacidade explicitando endpoint, Vercel e encaminhamento opcional por `LEAD_WEBHOOK_URL`;
  - pequenos ajustes de copy local no hero e em agendamento sem alterar a estrutura aprovada.
- [x] QA estático local: 10 páginas, zero resíduo de template antigo, JSON-LD válido, H1 único por rota, `robots.txt`/`sitemap.xml`/`vercel.json` presentes.
- [x] QA visual/interação local: screenshots 1440×900 e 390×844; zero overflow; menu mobile, formulário com UTM e tour 360 aprovados.
- [x] Lighthouse local pós-ajuste:
  - Desktop: 100 / 100 / 100 / 100.
  - Mobile: 98–99 / 100 / 100 / 100 em servidor local, com variação de LCP do poster e cache local. Validar novamente em produção após deploy.
- [x] Deploy produção da rodada incremental.
- [x] QA produção da rodada incremental:
  - URL final: `https://prime-force-stitch-preview.vercel.app`
  - Deployment: `https://prime-force-stitch-preview-jylynjfvz-georanking.vercel.app`
  - Deployment id: `dpl_Cx3bm1bHkesEFMEck8NdEqyZf82y`
  - Redirecionamentos canônicos: `/home.html` e `/index.html` → `/` com 308.
  - `home-mobile.html` preservada como rota legada com canonical próprio.
  - `robots.txt`, `sitemap.xml`, cache imutável de assets e endpoint `/api/leads/visit` aprovados.
  - Lighthouse produção final em `/home.html` seguindo redirect para `/`: desktop 100 / 100 / 100 / 100; mobile 100 / 100 / 100 / 100.
