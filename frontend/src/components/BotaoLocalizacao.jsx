import { useState } from 'react';
import { obterCidadeAtual } from '../localizacao';

// Botão "Usar minha localização". Quando encontra a cidade, chama aoEncontrar(cidade):
// quem usa o botão decide o que fazer com ela (ex.: preencher o campo "Saindo de").
function BotaoLocalizacao({ aoEncontrar }) {
    const [buscando, setBuscando] = useState(false);
    const [erro, setErro] = useState('');

    async function aoClicar() {
        setBuscando(true);
        setErro('');
        try {
            const cidade = await obterCidadeAtual();
            aoEncontrar(cidade);
        } catch (e) {
            setErro(e.message);
        } finally {
            setBuscando(false);
        }
    }

    return (
        <div className="flex flex-col gap-1">
            {/* type="button" para NÃO enviar o formulário em que o botão está */}
            <button
                type="button"
                onClick={aoClicar}
                disabled={buscando}
                className="flex items-center gap-1 w-fit text-sm font-medium text-petroleo hover:underline disabled:opacity-60"
            >
                <span className="material-symbols-rounded text-base">my_location</span>
                {buscando ? 'Localizando...' : 'Usar minha localização'}
            </button>
            {erro && <span className="text-xs text-laranja-escuro">{erro}</span>}
        </div>
    );
}

export default BotaoLocalizacao;
