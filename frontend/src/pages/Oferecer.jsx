import { useState } from 'react';
import { useNavigate } from 'react-router';
import { API } from '../utils';
import BotaoLocalizacao from '../components/BotaoLocalizacao';

// Classes repetidas nos campos do formulário
const estiloCampo = 'border border-slate-300 rounded-xl px-3 py-2 focus:outline-2 focus:outline-laranja';

// Tela "Oferecer carona": um formulário que cria uma carona no back-end (POST /carona)
function Oferecer() {
    // Um único estado guarda todos os campos do formulário
    const [form, setForm] = useState({
        motorista: '',
        origem: '',
        destino: '',
        data: '',
        vagas: '',
        preco: '',
    });
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState('');

    // useNavigate devolve uma função para trocar de tela pelo código
    const navigate = useNavigate();

    // Chamada a cada tecla digitada em QUALQUER campo.
    // O "name" do input diz qual propriedade do form deve mudar.
    function aoMudar(evento) {
        const { name, value } = evento.target;
        setForm({ ...form, [name]: value });   // copia o form e troca só aquele campo
    }

    async function aoEnviar(evento) {
        evento.preventDefault();   // impede o navegador de recarregar a página
        setEnviando(true);
        setErro('');
        try {
            const response = await fetch(API + '/carona', {
                method: 'POST',                                     // criar
                headers: { 'Content-Type': 'application/json' },    // avisa que o corpo é JSON
                body: JSON.stringify(form),                         // o objeto vira texto JSON
            });

            if (response.status === 201) {
                navigate('/');     // deu certo: volta para a busca, onde a carona nova aparece
            } else {
                setErro(await response.text());    // ex.: 400 com a mensagem do back-end
            }
        } catch (e) {
            console.log(e);
            setErro('Não foi possível publicar. O back-end está rodando?');
        } finally {
            setEnviando(false);
        }
    }

    return (
        <section className="flex flex-col gap-4 max-w-xl">
            <h1 className="font-titulo font-bold text-2xl text-petroleo">Oferecer carona</h1>

            <form onSubmit={aoEnviar} className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-4">
                <label className="flex flex-col gap-1">
                    <span className="text-sm font-medium">Motorista</span>
                    <input name="motorista" value={form.motorista} onChange={aoMudar} required className={estiloCampo} />
                </label>

                {/* Origem e destino: empilhados no celular, lado a lado a partir de 640px */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                        <label className="flex flex-col gap-1">
                            <span className="text-sm font-medium">Saindo de</span>
                            <input name="origem" value={form.origem} onChange={aoMudar} required placeholder="Ex.: São Carlos" className={estiloCampo} />
                        </label>
                        {/* Preenche só a origem, mantendo o resto do formulário como está */}
                        <BotaoLocalizacao aoEncontrar={cidade => setForm(atual => ({ ...atual, origem: cidade }))} />
                    </div>
                    <label className="flex flex-col gap-1">
                        <span className="text-sm font-medium">Indo para</span>
                        <input name="destino" value={form.destino} onChange={aoMudar} required placeholder="Ex.: Campinas" className={estiloCampo} />
                    </label>
                </div>

                {/* Data, vagas e preço: empilhados no celular, 3 colunas a partir de 640px */}
                <div className="grid gap-4 sm:grid-cols-3">
                    <label className="flex flex-col gap-1">
                        <span className="text-sm font-medium">Data</span>
                        <input type="date" name="data" value={form.data} onChange={aoMudar} required className={estiloCampo} />
                    </label>
                    <label className="flex flex-col gap-1">
                        <span className="text-sm font-medium">Vagas</span>
                        <input type="number" name="vagas" min="1" max="4" value={form.vagas} onChange={aoMudar} required className={estiloCampo} />
                    </label>
                    <label className="flex flex-col gap-1">
                        <span className="text-sm font-medium">Preço (R$)</span>
                        <input type="number" name="preco" min="0" value={form.preco} onChange={aoMudar} required className={estiloCampo} />
                    </label>
                </div>

                {erro && <p className="text-laranja-escuro">{erro}</p>}

                <button
                    type="submit"
                    disabled={enviando}
                    className="bg-laranja hover:bg-laranja-escuro disabled:opacity-60 text-white font-titulo font-semibold rounded-xl px-6 py-3"
                >
                    {enviando ? 'Publicando...' : 'Publicar carona'}
                </button>
            </form>
        </section>
    );
}

export default Oferecer;
