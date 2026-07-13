# Prime Force — pacote para revisão GPT

## Objetivo

Entregar ao GPT um pacote limpo do site Prime Force publicado em produção para revisão V2, mantendo claro que a versão atual foi aprovada como upgrade incremental e não deve ser sobrescrita sem análise.

URL atual publicada: https://prime-force-stitch-preview.vercel.app

## Conteúdo do pacote

- `project/`: site estático completo usado no deploy atual da Vercel.
- `qa/production-1440x900.png`: screenshot produção desktop.
- `qa/production-390x844.png`: screenshot produção mobile.
- `qa/lighthouse-production-mobile.json`: Lighthouse produção mobile.
- `qa/lighthouse-final-mobile.json`: Lighthouse local mobile.
- `qa/lighthouse-final-desktop.json`: Lighthouse local desktop.
- `WORKLOG_PRIME_FORCE_INCREMENTAL.md`: histórico, decisões, validações e riscos reais.
- `PROMPT-CURTO.md`: prompt pronto para colar no GPT.

## Validação já feita

- Deploy em produção no projeto `prime-force-stitch-preview`.
- Produção respondeu `200 OK`.
- Lighthouse produção mobile: Performance 100, Acessibilidade 96, Best Practices 96, SEO 100.
- Sem placeholders `[WHATSAPP]` ou `href="#"` na home publicada.
- Tour 360, hero, imagens, fontes locais e responsividade verificados.

## Rollback

Se uma revisão futura piorar o site, voltar ao commit funcional:

- `145dbc3 feat: apply prime force incremental premium upgrade`

Baseline pré-upgrade:

- `68fc03b chore: baseline before prime force incremental upgrade`

## Restrições para a próxima revisão

- Não usar template genérico.
- Não alterar identidade, paleta, copy ou ordem das seções sem justificar.
- Não inventar telefone/WhatsApp.
- Não substituir fotos por stock.
- Não publicar sem QA visual mobile/desktop e Lighthouse.
