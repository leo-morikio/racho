# Rachô — Front-end (AA2)

React + Vite + Tailwind CSS. Busca os dados no back-end (`../backend`).

## Como rodar

Em dois terminais:

```
cd backend && npm start        # API em http://localhost:3000
cd frontend && npm install     # só na primeira vez
cd frontend && npm run dev     # telas em http://localhost:5173
```

## Estrutura

```
src/
├── main.jsx                 ponto de entrada
├── index.css                Tailwind + tema com as cores do Rachô
├── App.jsx                  rotas
├── utils.js                 endereço da API e formatação de data
├── localizacao.js           Geolocation: descobre a cidade mais próxima (R6)
├── pages/
│   ├── Layout.jsx           topo, navegação e página atual
│   ├── Buscar.jsx           busca por origem/destino e lista (GET /carona?origem=&destino=)
│   ├── Detalhe.jsx          uma carona (GET /carona/:id)
│   └── Oferecer.jsx         formulário que cria carona (POST /carona)
└── components/
    ├── CardCarona.jsx       um card de carona (link para o detalhe)
    └── BotaoLocalizacao.jsx botão "Usar minha localização"
```
