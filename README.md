# Prime Force GPT Handoff

Pacote público para revisão do site Prime Force publicado em produção.

URL atual: https://prime-force-stitch-preview.vercel.app

## Como revisar

1. Leia `WORKLOG_PRIME_FORCE_INCREMENTAL.md`.
2. Abra o site estático em `project/`.
3. Compare com os screenshots em `qa/`.
4. Use os relatórios Lighthouse em `qa/` para performance, SEO e acessibilidade.
5. Use `PROMPT-CURTO.md` como instrução curta para revisão no GPT.

## Escopo

Este repositório não é o workspace completo de desenvolvimento. Ele contém somente o pacote limpo necessário para uma revisão externa:

- projeto estático publicado;
- QA visual;
- Lighthouse;
- decisões técnicas;
- prompt de revisão.

## Restrições importantes

- Não inventar telefone/WhatsApp.
- Não trocar a identidade visual sem justificativa.
- Não usar imagens stock genéricas.
- Não propor redesign total se melhorias incrementais resolverem.
