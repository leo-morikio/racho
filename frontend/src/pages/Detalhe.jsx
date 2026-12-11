import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { API, formatarData } from '../utils';

// Tela de detalhe de UMA carona. A rota é /carona/:id (definida no App.jsx).
function Detalhe() {
    // useParams lê os pedaços variáveis da URL. Em /carona/2, id vale "2".
    const { id } = useParams();

    const [carona, setCarona] = useState(null);           // null = ainda não chegou
    const [carregando, setCarregando] = useState(true);
    const [naoEncontrada, setNaoEncontrada] = useState(false);
    const [erro, setErro] = useState(false);

    // Busca a carona quando a tela abre E sempre que o id da URL mudar ([id])
    useEffect(() => {
        async function buscarCarona() {
            try {
                const response = await fetch(API + '/carona/' + id);   // GET /carona/2

                if (response.status === 404) {          // o back-end avisou que não existe
                    setNaoEncontrada(true);
                } else {
                    setCarona(await response.json());
                }
            } catch (e) {
                console.log(e);
                setErro(true);                          // back-end desligado ou inacessível
            } finally {
                setCarregando(false);
            }
        }
        buscarCarona();
    }, [id]);

    return (
        <section className="flex flex-col gap-4 max-w-xl">
            {/* <Link> troca de tela sem recarregar a página */}
            <Link to="/" className="flex items-center gap-1 text-petroleo font-medium w-fit hover:underline">
                <span className="material-symbols-rounded">arrow_back</span>
                Voltar para a busca
            </Link>

            {carregando && <p className="text-texto-fraco">Carregando carona...</p>}

            {erro && (
                <p className="text-laranja-escuro">
                    Não foi possível carregar a carona. O back-end está rodando?
                </p>
            )}

            {naoEncontrada && (
                <p className="text-laranja-escuro">Carona {id} não encontrada.</p>
            )}

            {carona && (
                <article className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-5">
                    <div>
                        <p className="text-sm text-texto-fraco">{formatarData(carona.data)}</p>
                        <h1 className="font-titulo font-bold text-2xl text-petroleo">
                            {carona.origem} → {carona.destino}
                        </h1>
                    </div>

                    {/* Lista de rótulo e valor. No celular 1 coluna, a partir de 640px 3 colunas */}
                    <dl className="grid gap-4 sm:grid-cols-3">
                        <div>
                            <dt className="text-sm text-texto-fraco">Motorista</dt>
                            <dd className="font-semibold">{carona.motorista}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-texto-fraco">Vagas</dt>
                            <dd className="font-semibold">{carona.vagas}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-texto-fraco">Preço por pessoa</dt>
                            <dd className="font-titulo font-bold text-xl text-petroleo">R$ {carona.preco}</dd>
                        </div>
                    </dl>
                </article>
            )}
        </section>
    );
}

export default Detalhe;
