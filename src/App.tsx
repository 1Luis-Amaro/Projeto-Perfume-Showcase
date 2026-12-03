import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { PerfumeDetalhes } from "./pages/PerfumeDetalhes";
import { ScrollToTop } from "./helpers/ScrollToTop";
import { CarrinhoProvider } from "./contexts/CarrinhoContext";
import { Carrinho } from "./pages/Carrinho";

function App() {
  return (
    // Container global: define o fundo cinza (bg-gray-200), altura mínima da tela (min-h-screen) 
    // e garante que o layout ocupe a largura toda, evitando a "faixa preta" no topo
<div className="bg-gray-200 min-h-screen w-full flex flex-col">
      <CarrinhoProvider>


      {/* BrowserRouter: Habilita a navegação entre páginas sem recarregar o navegador */}
      <BrowserRouter>
        <ScrollToTop />
        {/* Routes: Agrupa todas as rotas do sistema */}
        <Routes>
          
          {/* Rota raiz: quando a URL for "/", renderiza a página Home (vitrine) */}
          <Route path="/" element={<Home />} />
          
          {/* Rota dinâmica: o ":id" permite que a mesma página renderize perfumes diferentes.
              Ex: "/perfume/1" ou "/perfume/5" */}
          <Route path="/perfume/:id" element={<PerfumeDetalhes />} />
          <Route path="/carrinho" element={<Carrinho/>}/>
          
        </Routes>
      </BrowserRouter>
      </CarrinhoProvider>
    </div>
  );
}

export default App;