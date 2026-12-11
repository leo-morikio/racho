import { Link } from 'react-router';
import { formatarData } from '../utils';

// Um card de carona. Recebe a carona por "props" e só mostra os dados.
// O card inteiro é um <Link>: ao clicar, vai para /carona/<id> sem recarregar a página.
function CardCarona({ carona }) {
    return (
        <Link
            to={'/carona/' + carona.id}
            className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-3 transition hover:shadow-md hover:-translate-y-0.5"
        >
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm text-texto-fraco">Motorista</p>
                    <p className="font-semibold">{carona.motorista}</p>
                </div>
                <p className="font-titulo font-bold text-xl text-petroleo">R$ {carona.preco}</p>
            </div>

            <p className="font-titulo font-semibold text-lg">{carona.origem} → {carona.destino}</p>

            <div className="flex gap-4 text-sm text-texto-fraco">
                <span>{formatarData(carona.data)}</span>
                <span>{carona.vagas} {carona.vagas === 1 ? 'vaga' : 'vagas'}</span>
            </div>
        </Link>
    );
}

export default CardCarona;
