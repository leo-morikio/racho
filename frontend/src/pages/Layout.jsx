import { NavLink, Outlet } from 'react-router';

// Itens do menu: endereço, ícone (Material Symbols) e texto
const itens = [
    { to: '/', icone: 'search', texto: 'Buscar' },
    { to: '/oferecer', icone: 'add_circle', texto: 'Oferecer' },
];

// NavLink é um Link que sabe se está ativo (se a URL atual é a dele).
// Aqui a classe muda conforme isActive: laranja no item da tela atual.
function classeDoItem({ isActive }) {
    return isActive ? 'text-laranja' : 'text-texto-fraco hover:text-texto';
}

// Moldura comum a todas as telas: topo, conteúdo da página atual e navegação.
function Layout() {
    return (
        <div className="min-h-screen">
            <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 bg-white border-b border-slate-200">
                <NavLink to="/" className="flex items-center gap-2">
                    <img src="/logo.svg" alt="" className="w-8 h-8" />
                    <span className="font-titulo font-bold text-xl text-petroleo">
                        Rach<span className="text-laranja">ô</span>
                    </span>
                </NavLink>

                {/* Menu do DESKTOP: escondido no celular (hidden), aparece a partir de 1024px (lg:flex) */}
                <nav className="hidden lg:flex gap-6 font-medium">
                    {itens.map(item => (
                        <NavLink key={item.to} to={item.to} end className={classeDoItem}>
                            {item.texto}
                        </NavLink>
                    ))}
                </nav>
            </header>

            {/* Aqui entra a página da rota atual. pb-24 no celular para não ficar atrás da barra de baixo */}
            <main className="max-w-5xl mx-auto p-4 pb-24 lg:pb-4">
                <Outlet />
            </main>

            {/* Menu do CELULAR: barra fixa embaixo, some a partir de 1024px (lg:hidden) */}
            <nav className="fixed bottom-0 inset-x-0 z-10 grid grid-cols-2 bg-white border-t border-slate-200 lg:hidden">
                {itens.map(item => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end
                        className={({ isActive }) =>
                            'flex flex-col items-center gap-0.5 pt-2 pb-3 text-xs font-medium ' + classeDoItem({ isActive })
                        }
                    >
                        <span className="material-symbols-rounded text-2xl">{item.icone}</span>
                        {item.texto}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
}

export default Layout;
