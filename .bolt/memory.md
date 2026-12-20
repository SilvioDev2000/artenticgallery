# Project memory

## Product intent & audience

- Next.js app apresentando um acervo/galeria de obras (itens com imagens, exploração do acervo).
- Objetivo desta iteração: elevar o projeto a um padrão profissional (robustez, polimento, estados de erro/carregamento).

## Brand personality & voice

- Tom acolhedor e profissional; mensagens de erro claras e sem jargão técnico (ex.: "Tentar novamente").
- Comunicação com o usuário em português.

## Visual design & UX direction

- Visual e estrutura pré-existentes considerados bons; refinamento focado em robustez, não em redesign.
- Página 404 personalizada com ações úteis (voltar ao início, explorar o acervo) em vez de erro genérico.
- Página de erro global com botão "Tentar novamente" (sem tela branca).
- Loading states via skeletons/animções sutis para sensação de velocidade.
- Placeholder SVG elegante para obras sem foto.
- Open Graph configurado para cartões de compartilhamento com título, descrição e imagem.

## Decisions, constraints & rationale

- Corrigida configuração de dependências (React não instalava por causa do workspace config) — build validado sem erros.
- Adotado padrão profissional de páginas de estado: `not-found`, `error`, `loading`.
- Corrigido aviso de `metadataBase` nos metadados.

## Open questions & assumptions

- Domínio/URL de produção ainda não definido; `metadataBase` precisará apontar ao endereço real quando publicado.
- Suposição: o app é de exibição pública de acervo; fluxos de autenticação, se existirem, não foram abordados nesta iteração.