# HANDOFF — Prime Force Experience V3

Data: 2026-07-13

## Resumo

Revisão premium incremental aplicada no site atual da Prime Force, preservando a identidade aprovada: preto/azul, tipografia Oswald/Inter, grid editorial e copy sem inventar preços, planos, avaliações, números ou benefícios.

## Principais entregas

- Hero com vídeo `hero-prime-force-8s.mp4`, poster imediato, animação HTML/CSS da logo/texto e fallback para reduced motion/mobile.
- Fotos reais V3 organizadas por categoria conforme `media-manifest.json` e `page-media-map.json`.
- Galeria/modal premium acessível com teclado, Escape, setas, swipe, miniaturas, zoom, lazy loading e retorno de foco.
- Tour 360 sob demanda, carregando Pannellum apenas após clique.
- Header/footer consistentes em todas as rotas reais.
- Menu mobile funcional.
- Formulários de contato/agendamento com endpoint real `/api/leads/visit`, validação, consentimento e política de privacidade.
- SEO local: titles/descriptions/canonicals/JSON-LD/favicons/OG.
- Remoção de Tailwind CDN/Material Symbols das páginas geradas.

## Rotas cobertas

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
- `/politica-de-privacidade.html`

## Evidências locais

- Baseline: `outputs/qa/v3-baseline/`
- Pós-implementação: `outputs/qa/v3-after/`
- Inventário baseline: `outputs/qa/v3-baseline/route-inventory.json`
- QA visual: `outputs/qa/v3-after/visual-qa-results.json`
- Capturas: 44 screenshots em 1440×900, 1024×768, 390×844 e 360×800.
- Captura extra com lazy loading por rolagem: `outputs/qa/v3-after/mobile-390x844-home-scrolled-lazy-loaded.png`

## Gates locais

- Links/assets internos: aprovado, zero 404.
- Tailwind CDN/Material Symbols: removidos das páginas geradas.
- Acessibilidade/SEO estático: aprovado.
- Menu mobile: aprovado.
- Galeria: aprovado com teclado, Escape, setas, zoom e swipe.
- Tour 360 sob demanda: aprovado.
- Formulário com endpoint interceptado no navegador: aprovado.
- Handler `/api/leads/visit`: aprovado.
  - `POST` válido: 200.
  - `POST` sem telefone: 400.
  - `GET`: 405.
- Reduced motion: aprovado; vídeo não carrega fontes.
- Vercel dry-run: aprovado no projeto `prime-force-stitch-preview`, scope `georanking`.

## Lighthouse local

- Home desktop local: Performance 100, Acessibilidade 100, Best Practices 100, SEO 100.
- Home mobile local: Performance 97, Acessibilidade 100, Best Practices 100, SEO 100.

Observação: o mobile local ficou em 97 por LCP simulado de 2,6s no poster do hero. O peso total mobile ficou em ~354 KiB e CLS/TBT ficaram zerados; validar novamente em produção/CDN.

## Deploy produção

- URL final: https://prime-force-stitch-preview.vercel.app
- Deployment: https://prime-force-stitch-preview-9luf9a34l-georanking.vercel.app
- Inspect: https://vercel.com/georanking/prime-force-stitch-preview/85gcUPvt3PSxpEooCC5CTCTdqi98
- Deployment id: `dpl_85gcUPvt3PSxpEooCC5CTCTdqi98`
- Commit funcional pré-deploy: `82358e6 feat: apply prime force experience v3`

## QA produção

- Rotas desktop/mobile: 22 checks, zero 404, zero erro de console, zero overflow.
- Evidência: `outputs/qa/v3-after/production-route-qa-results.json`
- Screenshots produção:
  - `outputs/qa/v3-after/production-desktop-home.png`
  - `outputs/qa/v3-after/production-mobile-home.png`
  - `outputs/qa/v3-after/production-mobile-agendar-visita.png`
- Interações em produção: menu mobile, galeria, Escape, setas e tour 360 aprovados.
- Endpoint produção `/api/leads/visit`: `POST` QA retornou `{ "ok": true }`.

## Lighthouse produção

- Home desktop produção: Performance 100, Acessibilidade 100, Best Practices 100, SEO 100.
- Home mobile produção: Performance 100, Acessibilidade 100, Best Practices 100, SEO 100.
- Evidências:
  - `outputs/qa/v3-after/lighthouse-production-home-desktop.json`
  - `outputs/qa/v3-after/lighthouse-production-home-mobile.json`

## Riscos reais

- WhatsApp: links usam o telefone público `(62) 9810-0444` em formato `wa.me/556298100444`, mas ainda precisa confirmação do cliente de que esse número recebe WhatsApp.
- Formulário: o endpoint é real e registra/valida no servidor. Para entrega operacional à equipe por webhook/e-mail/CRM, configurar `LEAD_WEBHOOK_URL` no Vercel.

## Próximo passo recomendado

Confirmar com o cliente se `(62) 9810-0444` é WhatsApp e configurar `LEAD_WEBHOOK_URL` caso a equipe queira receber leads fora dos logs/funções da Vercel.

## Rodada incremental — revisão sênior GPT

Esta rodada tratou a revisão externa sem redesenhar o site aprovado. A maior parte dos problemas citados era de versões antigas, mas foram implementados os ajustes técnicos ainda úteis: canonical único para a home, breadcrumbs, `robots.txt`, `sitemap.xml`, cache de assets, menu mobile com foco preso, formulário com honeypot/UTM/origem, endpoint com metadados e política de privacidade mais explícita sobre `/api/leads/visit`, Vercel e `LEAD_WEBHOOK_URL`.

Evidências locais:

- `outputs/qa/senior-review-after/home-desktop-1440x900.png`
- `outputs/qa/senior-review-after/home-mobile-390x844.png`
- `outputs/qa/senior-review-after/contato-mobile-390x844.png`
- `outputs/qa/senior-review-after/interaction-qa.json`
- `outputs/qa/senior-review-after/lighthouse-local-desktop.json`
- `outputs/qa/senior-review-after/lighthouse-local-mobile.json`

Lighthouse local da rodada:

- Desktop: Performance 100, Acessibilidade 100, Best Practices 100, SEO 100.
- Mobile: Performance 98–99, Acessibilidade 100, Best Practices 100, SEO 100 em servidor local; repetir em produção com headers da Vercel.

Deploy final da rodada:

- URL final: `https://prime-force-stitch-preview.vercel.app`
- Deployment: `https://prime-force-stitch-preview-jylynjfvz-georanking.vercel.app`
- Inspect: `https://vercel.com/georanking/prime-force-stitch-preview/Cx3bm1bHkesEFMEck8NdEqyZf82y`
- Deployment id: `dpl_Cx3bm1bHkesEFMEck8NdEqyZf82y`
- Commit pré-deploy: `b54a84c fix: add canonical redirects for prime force home`

QA produção da rodada:

- `/home.html` e `/index.html`: 308 para `/`.
- `/home-mobile.html`: 200 preservado como rota legada com canonical próprio.
- `robots.txt` e `sitemap.xml`: 200.
- Assets V3: `Cache-Control: public, max-age=31536000, immutable`.
- Endpoint `/api/leads/visit`: POST real 200; honeypot 200 silencioso.
- Menu mobile, formulário com UTM/foco no status e tour 360 sob demanda aprovados em produção.
- Lighthouse produção final em `/home.html` seguindo redirect para `/`:
  - Desktop: Performance 100, Acessibilidade 100, Best Practices 100, SEO 100.
  - Mobile: Performance 100, Acessibilidade 100, Best Practices 100, SEO 100.

Evidências finais:

- `outputs/qa/senior-review-after/production-redirect-endpoint-qa.json`
- `outputs/qa/senior-review-after/production-interaction-qa.json`
- `outputs/qa/senior-review-after/lighthouse-production-desktop.json`
- `outputs/qa/senior-review-after/lighthouse-production-mobile.json`
