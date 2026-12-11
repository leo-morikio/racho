import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());          // deixa o front-end (outra porta) chamar este servidor
app.use(express.json());  // lê o JSON enviado no corpo da requisição (req.body)

// Os dados ficam em memória: ao reiniciar o servidor, voltam a ser estes
const caronas = [
    { id: 1, motorista: 'Mariana Souza', origem: 'São Carlos', destino: 'Campinas', data: '2026-09-25', vagas: 3, preco: 25 },
    { id: 2, motorista: 'Rafael Ferreira', origem: 'São Carlos', destino: 'Araraquara', data: '2026-09-25', vagas: 1, preco: 18 },
    { id: 3, motorista: 'Ana Nogueira', origem: 'Campinas', destino: 'São Paulo', data: '2026-12-20', vagas: 2, preco: 30 },
];

// Próximo id a ser usado. Um contador nunca repete id, mesmo se um dia houver DELETE.
let proximoId = 4;

// Deixa o texto em minúsculas e sem acentos: "São Carlos" → "sao carlos"
function normalizar(texto) {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// true se "texto" contém "busca", sem diferenciar maiúsculas nem acentos.
// Se não veio busca (campo vazio), não filtra: devolve true.
function contem(texto, busca) {
    if (!busca) {
        return true;
    }
    return normalizar(texto).includes(normalizar(busca));
}

// Lista as caronas. Os dois filtros são opcionais e podem ser usados juntos:
//   GET /carona                                    → todas
//   GET /carona?origem=sao carlos                  → só as que saem de São Carlos
//   GET /carona?origem=campinas&destino=sao paulo  → os dois filtros ao mesmo tempo
// req.query guarda o que vem depois do "?" na URL.
app.get('/carona', (req, res) => {
    const { origem, destino } = req.query;
    const filtradas = caronas.filter(c => contem(c.origem, origem) && contem(c.destino, destino));
    return res.json(filtradas);
});

// Busca uma carona pelo id (ex.: /carona/1)
app.get('/carona/:id', (req, res) => {
    const carona = caronas.find(c => c.id === Number(req.params.id));
    if (!carona) {
        return res.status(404).send('Carona não existe');
    }
    return res.json(carona);
});

// Cria uma carona com os dados enviados
app.post('/carona', (req, res) => {
    const { motorista, origem, destino, data, vagas, preco } = req.body;

    // Validação: não deixa criar carona faltando informação (400 = erro de quem enviou)
    if (!motorista || !origem || !destino || !data || !vagas || preco === undefined || preco === '') {
        return res.status(400).send('Preencha motorista, origem, destino, data, vagas e preço');
    }

    const nova = {
        id: proximoId,
        motorista,
        origem,
        destino,
        data,
        vagas: Number(vagas),   // do formulário chega como texto; guarda como número
        preco: Number(preco),
    };
    proximoId++;
    caronas.push(nova);
    return res.status(201).json(nova);
});

app.listen(3000, () => {
    console.log('Escutando na porta 3000');
});
