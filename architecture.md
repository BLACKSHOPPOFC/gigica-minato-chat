# Arquitetura e direção visual — Gigica & MINATO

## Arquitetura

- **Frontend:** React + TypeScript + Vite, servido como site estático.
- **Dados:** `client/public/conversation.txt`, carregado com `fetch` no navegador e interpretado por parser próprio do formato exportado.
- **Persistência:** `localStorage` com a chave `gigica-minato-favorites`; nenhuma conta, servidor ou banco é necessário.
- **Assets:** `client/public/gigica.jpg` é usado como avatar e textura de fundo.
- **Performance:** todos os registros são mantidos em memória para busca, enquanto a renderização inicia com as últimas 280 mensagens e permite carregar blocos anteriores.
- **Rotas:** uma única rota pública `/`.

## Design

### Direção escolhida — “álbum de conversa”

- **Movimento:** editorial íntimo contemporâneo, entre um diário visual e uma interface de mensageiro.
- **Princípios:** acolhedor sem ser infantil; leitura em primeiro lugar; detalhes afetivos discretos; identidade própria em vez de cópia literal.
- **Filosofia de cor:** verdes sálvia e musgo passam sensação de cuidado e memória; pêssego aparece como calor e destaque para favoritos; fundos claros mantêm uma conversa longa confortável.
- **Layout:** um único “álbum” vertical, com cabeçalho compacto, parede de conversa e navegação contextual; o conteúdo fica centralizado apenas para proteger a leitura, sem painéis laterais desnecessários.
- **Assinaturas:** foto tratada como papel de parede; chips de data como pequenas etiquetas de álbum; coração mínimo dentro de cada mensagem.
- **Interação:** ações aparecem no contexto da conversa; pesquisar mostra resultados e navegação sem retirar o usuário do fluxo; favoritos têm feedback visual sutil.
- **Animação:** transições de hover curtas, foco suave ao navegar entre resultados e carregamento discreto; nada compete com o texto.
- **Tipografia:** DM Sans para corpo e metadados; Playfair Display para o nome Gigica e estados vazios, criando contraste entre precisão e afeto.
- **Essência:** uma lembrança digital que transforma um arquivo difícil de ler em um lugar confortável para revisitar.
- **Personalidade:** íntima, cuidadosa, nostálgica.
- **Voz:** microcopy simples e afetiva, por exemplo “nossa conversa, do nosso jeito” e “guardar uma mensagem é deixar um pedacinho dela por perto”.
- **Wordmark:** o nome “Gigica” no cabeçalho funciona como assinatura editorial; o par “Gigica & MINATO” aparece na barra inferior como selo do arquivo.
- **Cor proprietária:** verde sálvia `#527c64`, aplicado nos controles e no estado ativo.

## Alternativas consideradas

- **Caderno digital minimalista** (0,07): mais monocromático e tipográfico, com menos sensação de conversa.
- **Noite neon romântica** (0,04): fundo escuro e acentos luminosos, mais dramático e menos confortável para leitura longa.
- **Álbum de conversa** (0,89): escolhido por equilibrar a dinâmica familiar de mensageiros com uma identidade íntima própria.
