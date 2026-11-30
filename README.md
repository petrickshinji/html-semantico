# Cenário BR de E-sports

## Arquivos do projeto
- `index.html`: página inicial com as modalidades em destaque e dicas para iniciantes.
- `setup.html`: página com orientações sobre periféricos e rotina de treino.
- `catalogo.html` e `catalogo.js`: catálogo dinâmico carregado via `fetch` com busca por texto, filtro por categoria, ordenação, resumo de preços com `reduce` e favoritos salvos no `localStorage`.
- `dados.json`: arquivo JSON com 12 periféricos usados no cenário competitivo.
- `estilo.css`: folha de estilos usada em todas as páginas do site.
- `SEO.md`: registro das alterações de SEO e notas do Lighthouse feitas na Atividade 2.

## Campos do `dados.json`
O arquivo contém uma lista de 12 objetos, cada um com os seguintes campos:

- `id` (`number`): identificador único do equipamento.
- `nome` (`string`): nome do periférico.
- `categoria` (`string`): tipo do equipamento (`Mouse`, `Monitor`, `Headset`, `Teclado` ou `Mousepad`).
- `preco` (`number`): valor médio de referência em reais.
- `disponivel` (`boolean`): indica se o produto está em estoque (`true` ou `false`).
- `jogos` (`array`): lista de jogos em que o equipamento é mais usado (`CS2`, `Valorant`, `LoL`).
- `detalhes` (`object`): objeto aninhado com os campos `marca` (`string`) e `info` (`string`) trazendo as especificações principais do item.