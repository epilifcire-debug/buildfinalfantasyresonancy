# Guia de Build — Final Fantasy Resonance

PWA estático (HTML/CSS/JS, sem backend) com:
- **Personagens:** melhores Visions (com tier), combo principal, build de fim de jogo, escolha de diálogo e em que capítulo usar cada um.
- **Visions:** tier list S/A/B/C com sprite animado e ícone de cada uma (artes do ffresonance.wiki), papel, elementos, pontos fortes e quem usa cada uma. Cada Vision tem página com como obter, Resonance, habilidades por Awakening (com o shard) e Mastery Rank com MRP (`vkit.json`, do ffresonance.wiki).
- **Ordem de evolução (`#/e`):** quais Visions despertar e subir de Mastery Rank primeiro, capítulo a capítulo (`evol.js`).
- **Farm:** onde upar (EXP), MRP, Gil e Magicite/Tablet Shards por capítulo, nível recomendado, bônus e erros comuns (`farm.js`).
- **Times por capítulo:** time ativo e reserva do Capítulo 1 ao fim de jogo, com dicas.

## Rodar local
```
python3 -m http.server 8080
```
Abrir http://localhost:8080. Conferir os dados: `node tests/check-data.js`.

## Publicar
Qualquer hospedagem estática (GitHub Pages: Settings → Pages → branch `main`, pasta `/`). Não precisa de variáveis de ambiente.

## Atualizar
1. Editar `data.js` (conteúdo) e subir a versão em `version.js` (é a única fonte: aparece no rodapé e troca o cache do service worker).
2. Quem já instalou vê o aviso "Nova versão do guia" com **Atualizar agora**.

by: efcsys — https://www.efcsys.com
