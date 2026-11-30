import { BrowserRouter, Routes, Route } from 'react-router';
import Layout from './pages/Layout';
import Buscar from './pages/Buscar';
import Detalhe from './pages/Detalhe';
import Oferecer from './pages/Oferecer';

// Rotas do app: qual página aparece em cada endereço.
// O Layout fica em volta de todas as páginas (o <Outlet /> dele é onde a página entra).
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Buscar />} />                {/* /          */}
                    <Route path="carona/:id" element={<Detalhe />} />   {/* /carona/1  */}
                    <Route path="oferecer" element={<Oferecer />} />    {/* /oferecer  */}
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
