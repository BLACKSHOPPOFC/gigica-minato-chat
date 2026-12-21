# Requisitos — Gigica & MINATO

## Produto

Um leitor privado, leve e responsivo para uma conversa exportada do WhatsApp entre Gigica e MINATO. O projeto não é um novo mensageiro nem sincroniza com o WhatsApp: ele apresenta o arquivo exportado de forma mais confortável e afetiva.

## Requisitos funcionais

- Importar e interpretar o arquivo TXT exportado do WhatsApp, incluindo mensagens com múltiplas linhas.
- Identificar MINATO e Giovanna no arquivo e apresentar Giovanna como Gigica.
- Separar as mensagens visualmente por remetente, usando alinhamento e cores distintos.
- Preservar a data e o horário originais e inserir separadores legíveis entre os dias.
- Pesquisar palavras e frases na conversa inteira, com contagem, destaque e navegação entre resultados.
- Favoritar e desfavoritar mensagens individualmente.
- Persistir favoritos no `localStorage` do navegador do aparelho, sem login e sem banco.
- Usar a foto fornecida de Gigica como fundo, com tratamento de contraste para manter o texto legível.
- Funcionar bem em telas de celular e desktop.
- Não incluir as mídias da exportação nesta primeira versão.

## Decisões e limites

- O arquivo de conversa e a foto são assets estáticos do projeto; o navegador carrega o TXT e faz o parsing no cliente.
- Para evitar uma página lenta com dezenas de milhares de nós no DOM, a conversa é lida inteira, mas renderizada em blocos progressivos, começando pelas mensagens mais recentes.
- Favoritos são locais ao navegador; limpar os dados do site ou trocar de aparelho remove essa cópia.
- O visual é apenas inspirado na dinâmica de mensageiros, com identidade própria em verde sálvia e pêssego.
