// Localização do usuário (R6: Geolocation API do navegador)
//
// O navegador só informa latitude e longitude. Para transformar isso no nome de
// uma cidade, perguntamos ao Nominatim (OpenStreetMap). Se ele não responder,
// usamos como reserva a cidade mais próxima de uma lista local.

const CIDADES = [
    { nome: 'São Carlos', lat: -22.0087, lon: -47.8909 },
    { nome: 'Araraquara', lat: -21.7845, lon: -48.1780 },
    { nome: 'Ribeirão Preto', lat: -21.1704, lon: -47.8103 },
    { nome: 'Campinas', lat: -22.9099, lon: -47.0626 },
    { nome: 'São Paulo', lat: -23.5505, lon: -46.6333 },
    { nome: 'Rio Claro', lat: -22.4149, lon: -47.5651 },
    { nome: 'Piracicaba', lat: -22.7253, lon: -47.6492 },
    { nome: 'Limeira', lat: -22.5647, lon: -47.4017 },
    { nome: 'Bauru', lat: -22.3246, lon: -49.0871 },
    { nome: 'Jaú', lat: -22.2936, lon: -48.5592 },
    { nome: 'Sorocaba', lat: -23.5015, lon: -47.4526 },
];

// Mais longe que isso (em graus, cerca de 55 km), consideramos que não há cidade conhecida perto
const DISTANCIA_MAXIMA = 0.5;

// Devolve o nome da cidade da lista mais próxima das coordenadas, ou null se nenhuma estiver perto
function cidadeMaisProxima(lat, lon) {
    let maisProxima = null;
    let menorDistancia = Infinity;

    for (const cidade of CIDADES) {
        // Distância "em linha reta" entre os dois pontos (Pitágoras com latitude e longitude).
        // Não é exata em km, mas serve para comparar qual cidade está mais perto.
        const distancia = Math.sqrt((cidade.lat - lat) ** 2 + (cidade.lon - lon) ** 2);
        if (distancia < menorDistancia) {
            menorDistancia = distancia;
            maisProxima = cidade;
        }
    }

    return menorDistancia <= DISTANCIA_MAXIMA ? maisProxima.nome : null;
}

// Pergunta ao Nominatim (OpenStreetMap) qual é a cidade dessas coordenadas
// (geocodificação reversa, como no exemplo do professor). Devolve null se falhar.
async function cidadePeloNominatim(lat, lon) {
    try {
        const url = 'https://nominatim.openstreetmap.org/reverse?format=json&accept-language=pt-BR'
            + '&lat=' + lat + '&lon=' + lon;
        const response = await fetch(url);
        const dados = await response.json();
        const endereco = dados.address || {};
        return endereco.city || endereco.town || endereco.municipality || endereco.village || null;
    } catch (e) {
        console.log(e);
        return null;   // sem internet ou serviço fora do ar
    }
}

// Pede a localização ao navegador e devolve (Promise) o nome da cidade.
// O navegador mostra ao usuário o pedido de permissão de localização.
export function obterCidadeAtual() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Seu navegador não permite obter a localização.'));
            return;
        }

        navigator.geolocation.getCurrentPosition(
            // Deu certo: o navegador entrega a posição
            async (posicao) => {
                const { latitude, longitude } = posicao.coords;
                // 1º tenta o Nominatim; se falhar, usa a cidade mais próxima da lista local
                const cidade = (await cidadePeloNominatim(latitude, longitude))
                    || cidadeMaisProxima(latitude, longitude);
                if (cidade) {
                    resolve(cidade);
                } else {
                    reject(new Error('Nenhuma cidade conhecida perto de você. Digite a origem.'));
                }
            },
            // Deu errado: usuário negou a permissão, ou não foi possível localizar
            () => reject(new Error('Não foi possível obter sua localização. Verifique a permissão do navegador.')),
            { timeout: 10000 },
        );
    });
}
