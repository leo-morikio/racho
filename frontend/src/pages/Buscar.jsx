import { useEffect, useState } from 'react';
import CardCarona from '../components/CardCarona';
import { API } from '../utils';

function Buscar() {
    // Estado: os dados que a tela mostra. Quando mudam, o React redesenha a tela.
    const [caronas, setCaronas] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(false);

    // O que está digitado no campo "Indo para". O campo é "controlado":
    // ele mostra o valor deste estado, e cada tecla digitada atualiza o estado.
    const [destino, setDestino] = useState('');

    // Busca as caronas no back-end. Se vier um destino, manda como filtro na URL:
    //   GET /carona                  (sem filtro)
    //   GET /carona?destino=campinas (com filtro)
    async function buscarCaronas(filtro) {
        setCarregando(true);
        setErro(false);
        try {
            let url = API + '/carona';
            if (filtro) {
                // encodeURIComponent protege acentos e espaços (ex.: "Ribeirão Preto")
                url = url + '?destino=' + encodeURIComponent(filtro);
            }
            const response = await fetch(url);
            setCaronas(await response.json());
        } catch (e) {
            console.log(e);
            setErro(true);
        } finally {
            setCarregando(false);
        }
    }

    // Ao abrir a tela, busca todas as caronas (sem filtro)
    useEffect(() => {
        buscarCaronas('');
    }, []);

    // Ao enviar o formulário (clicar em Buscar ou apertar Enter)
    function aoBuscar(evento) {
        evento.preventDefault();   // impede o navegador de recarregar a página
        buscarCaronas(destino);
    }

    return (
        <section className="flex flex-col gap-4">
            <h1 className="font-titulo font-bold text-2xl text-petroleo">Pra onde você vai?</h1>

            {/* Formulário de busca: no celular empilhado, a partir de 640px em linha */}
            <form onSubmit={aoBuscar} className="flex flex-col sm:flex-row gap-3 bg-white rounded-2xl border border-slate-200 p-4">
                <label className="flex-1 flex flex-col gap-1">
                    <span className="text-sm font-medium">Indo para</span>
                    <input
                        type="text"
                        value={destino}
                        onChange={e => setDestino(e.target.value)}
                        placeholder="Ex.: Campinas"
                        className="border border-slate-300 rounded-xl px-3 py-2 focus:outline-2 focus:outline-laranja"
                    />
                </label>
                <button
                    type="submit"
                    className="sm:self-end bg-laranja hover:bg-laranja-escuro text-white font-titulo font-semibold rounded-xl px-6 py-2"
                >
                    Buscar
                </button>
            </form>

            {carregando && <p className="text-texto-fraco">Carregando caronas...</p>}

            {erro && (
                <p className="text-laranja-escuro">
                    Não foi possível carregar as caronas. O back-end está rodando?
                </p>
            )}

            {!carregando && !erro && (
                <>
                    <p className="text-texto-fraco">
                        {caronas.length} {caronas.length === 1 ? 'carona encontrada' : 'caronas encontradas'}
                    </p>

                    {/* Grade responsiva: 1 coluna no celular, 2 a partir de 640px, 3 a partir de 1280px */}
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {caronas.map(c => <CardCarona key={c.id} carona={c} />)}
                    </div>
                </>
            )}
        </section>
    );
}

export default Buscar;
