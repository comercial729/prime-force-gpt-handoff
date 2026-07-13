# Prime Force Experience V3 — GPT Handoff

Repositório público para revisão por GPT/IA do redesign premium incremental da landing Prime Force, já com a rodada de correções da revisão sênior aplicada.

Site em produção: https://prime-force-stitch-preview.vercel.app
Deployment final da rodada: https://prime-force-stitch-preview-jylynjfvz-georanking.vercel.app

Conteúdo:

- `project/`: site estático final publicado na Vercel.
- `HANDOFF_PRIME_FORCE_V3.md`: resumo, gates e riscos reais.
- `WORKLOG_PRIME_FORCE_V3.md`: histórico de execução e checklist.
- `qa/senior-review-after/`: evidências finais de produção, Lighthouse 100/100/100/100 desktop/mobile, screenshots e testes de interação.

Notas importantes:

- Não redesenhar do zero; preservar identidade aprovada.
- Não inventar preços, planos, avaliações, números ou benefícios.
- `/home.html` e `/index.html` redirecionam para `/` em produção para manter canonical correto; `home-mobile.html` foi preservada como rota legada.
- WhatsApp ainda precisa confirmação do cliente para o telefone público usado.
- Para envio operacional dos leads, configurar `LEAD_WEBHOOK_URL` no projeto Vercel.
