# WORKLOG — Prime Force upgrade incremental

Data: 2026-07-12  
Status: publicado e validado — upgrade incremental concluído.

## Regra de congelamento

Upgrade exclusivamente incremental no site atual aprovado `https://prime-force-stitch-preview.vercel.app/`.

Preservar estrutura, ordem das seções, paleta, tipografia, copy, grid, componentes, identidade visual, rotas e comportamento aprovado. Alterar somente itens autorizados pelo pacote `prime_force_upgrade_package`.

## Baseline antes de alterações

- Commit de segurança: `68fc03b chore: baseline before prime force incremental upgrade`
- Screenshots públicos:
  - `outputs/qa/baseline-incremental/prime-force-current-1440x900.png`
  - `outputs/qa/baseline-incremental/prime-force-current-768x1024.png`
  - `outputs/qa/baseline-incremental/prime-force-current-390x844.png`
- Links/âncoras atuais:
  - `outputs/qa/baseline-incremental/links-current.json`
- Lighthouse mobile atual:
  - `outputs/qa/baseline-incremental/lighthouse-current-mobile.json`
  - Performance 86, Acessibilidade 96, Boas Práticas 96, SEO 100
  - FCP 2.9 s, LCP 3.1 s, CLS 0, TBT 0 ms

## Checklist vivo

- [x] Ler integralmente pacote `prime_force_upgrade_package`.
- [x] Criar commit de segurança antes de alterações.
- [x] Capturar baseline 1440×900, 768×1024 e 390×844.
- [x] Registrar Lighthouse e links atuais.
- [x] Identificar pasta fonte que corresponde ao site aprovado atual.
- [x] Aplicar somente media manifest/assets prontos.
- [x] Upgrade incremental do hero: poster, vídeo/crop, overlay e carregamento progressivo.
- [x] Animação elegante e única do texto do hero, preservando copy.
- [x] Melhorar aplicação técnica da logo existente sem redesenhar.
- [x] Aplicar imagens indicadas no manifest em seções existentes.
- [x] Microinterações discretas autorizadas, sem template 21st genérico.
- [x] Tour 360 sob demanda sem alterar arquitetura visual.
- [x] Correções pontuais da auditoria: Planos, nota de IA, bioimpedância, WhatsApp, CTAs, SEO/a11y.
- [x] Comparar visualmente cada grupo com baseline desktop/mobile.
- [x] Rodar build/validação de arquivos estáticos.
- [x] Testar links, responsividade, acessibilidade, reduced motion e performance.
- [x] Rodar Lighthouse final.
- [x] Commit funcional final.

## Decisões

- Não usar a versão redesenhada Opção B como base deste pedido.
- O baseline visual aprovado é o site público atual, com hero full-bleed, fachada, headline atual e navegação existente.
- O vídeo `video-reference/hero-storyboard-reference-8s.mp4` é referência de direção, não asset final obrigatório.
- Mobile deve preferir poster estático salvo arquivo específico leve.
- `DJI_0933.MP4` não estava disponível no workspace; por isso o patch usa o vídeo 8s fornecido no pacote como mídia controlada do hero, com poster-first e carregamento apenas desktop/idle.
- O poster mobile do pacote mostrava evento/pessoas sob a dobra; para preservar legibilidade e seguir a auditoria, mobile usa o poster de fachada tratado.
- Sem telefone validado, placeholders `[WHATSAPP]` foram substituídos por destino `contato.html`/texto genérico de contato, sem inventar número.
- Para recuperar PageSpeed sem alterar a identidade aprovada, as mesmas fontes Inter/Oswald passaram a ser servidas localmente em WOFF2 latin.
- O comando `vercel build --prod` criou acidentalmente o projeto `georanking/prime-force-vercel-deploy`; o link local `.vercel` foi removido. A publicação correta deve usar explicitamente `--project prime-force-stitch-preview`.

## Evidências finais locais

- QA visual:
  - `outputs/qa/incremental/final-scrolled-1440x900.png`
  - `outputs/qa/incremental/final-scrolled-390x844.png`
  - `outputs/qa/incremental/menu-open-390x844.png`
  - `outputs/qa/incremental/tour-open-1440x900.png`
- Lighthouse final local:
  - Mobile: Performance 99, Acessibilidade 96, Boas Práticas 96, SEO 100; FCP 1.0 s, LCP 2.2 s, CLS 0, TBT 40 ms.
  - Desktop: Performance 100, Acessibilidade 96, Boas Práticas 96, SEO 100; FCP 0.3 s, LCP 0.6 s, CLS 0, TBT 10 ms.
- Check estático:
  - 9 HTMLs, 1 H1 em `home.html`, 8 imagens com `alt`, 0 placeholders `[WHATSAPP]`/`href="#"`, 0 links internos quebrados na home.
  - `prefers-reduced-motion` presente, vídeo decorativo com `aria-hidden`, tour 360 carregado sob demanda.
- Vercel dry-run:
  - `outputs/qa/incremental/vercel-dry-run.json`
  - Projeto alvo: `prime-force-stitch-preview`; 39 arquivos, ~12.9 MB, framework estático/Other.

## Evidências pós-deploy

- Deploy Vercel:
  - Produção aliasada: `https://prime-force-stitch-preview.vercel.app`
  - Deployment: `https://prime-force-stitch-preview-livs71hig-georanking.vercel.app`
  - Resultado: `outputs/qa/incremental/vercel-deploy-result.json`
- Verificação HTTP produção:
  - `200 OK`, `Server: Vercel`, `Strict-Transport-Security` presente.
  - HTML contém hero poster upgrade, fontes locais, tour 360 e não contém placeholders `[WHATSAPP]`/`href="#"`.
- Screenshots produção:
  - `outputs/qa/incremental/production-1440x900.png`
  - `outputs/qa/incremental/production-390x844.png`
- Lighthouse produção mobile:
  - `outputs/qa/incremental/lighthouse-production-mobile.json`
  - Performance 100, Acessibilidade 96, Boas Práticas 96, SEO 100; FCP 0.9 s, LCP 1.4 s, CLS 0, TBT 0 ms.

## Pendências / riscos reais

1. O arquivo bruto `DJI_0933.MP4` indicado no manifest não estava disponível; foi usado o vídeo 8s entregue no pacote.
2. Não foi inventado número de WhatsApp; CTAs sem telefone validado apontam para `contato.html`.
3. A validação `vercel build --prod` criou acidentalmente o projeto `georanking/prime-force-vercel-deploy`; ele não foi usado nem aliasado ao domínio de produção. A tentativa automática de remoção pela CLI foi abortada pela própria confirmação interativa.
