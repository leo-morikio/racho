import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());          // deixa o front-end (outra porta) chamar este servidor
app.use(express.json());  // lê o JSON enviado no corpo da requisição (req.body)

// Os dados ficam em memória: ao reiniciar o servidor, voltam a ser estes
const caronas = [
    { id: 1, motorista: 'Mariana Souza', destino: 'Campinas', data: '2026-09-25', vagas: 3, preco: 25 },
    { id: 2, motorista: 'Rafael Ferreira', destino: 'Araraquara', data: '2026-09-25', vagas: 1, preco: 18 },
];

// Próximo id a ser usado. Um contador nunca repete id, mesmo se um dia houver DELETE.
let proximoId = 3;

// Lista as caronas.
//   GET /carona                   → todas
//   GET /carona?destino=campinas  → só as que têm "campinas" no destino
// req.query guarda o que vem depois do "?" na URL.
app.get('/carona', (req, res) => {
    const destino = req.query.destino;
    if (!destino) {
        return res.json(caronas);
    }
    const busca = destino.toLowerCase();
    const filtradas = caronas.filter(c => c.destino.toLowerCase().includes(busca));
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
    const { motorista, destino, data, vagas, preco } = req.body;

    // Validação: não deixa criar carona faltando informação (400 = erro de quem enviou)
    if (!motorista || !destino || !data || !vagas || preco === undefined || preco === '') {
        return res.status(400).send('Preencha motorista, destino, data, vagas e preço');
    }

    const nova = {
        id: proximoId,
        motorista,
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
