import { useState } from "react";
import { Header } from "../components/Header";
import { perfumes } from "../data/perfumes";
import { Hero } from "../components/Hero";
import { PerfumeCard } from "../components/PerfumeCard";



export function Home() {
  
  const [categoria, setCategoria] = useState('Todos') //estado da categoria do meu perfume
  const perfumesFiltrados = perfumes.filter((perfume) => categoria === 'Todos' ? true : perfume.genero === categoria) // Cria uma nova lista filtrada: se a categoria atual for 'Todos', retorna todos os perfumes. Se não, retorna apenas os perfumes cujo gênero seja igual à categoria selecionada.

     function rolarParaVitrine(){ //função de rolar até os meus perfumes
    const secaoVitrine  = document.getElementById('vitrine') //coloquei o id vitrine aonde aparece meus perfumes e busco na DOM esse id
    // A proteção "if" garante que o elemento existe antes de tentar rolar 
  // (evita erros no TypeScript caso a página ainda não tenha carregado)
    if(secaoVitrine) { 
      secaoVitrine.scrollIntoView({behavior: 'smooth'}) // Executa a rolagem suave (behavior: 'smooth') até o elemento encontrado
    }
  }

  return (
    // Container principal da página
    <div className=" items-center">

    {/* Componente do Cabeçalho: recebe o estado atual, a função que altera esse estado e a de rolagem */}
    <Header  categoria={categoria} setCategoria={setCategoria} rolarParaVitrine={rolarParaVitrine} />

    {/* Componente Hero: recebe as funções para resetar a categoria e rolar a tela ao clicar em "Ver Coleção" */}
    <Hero setCategoria={setCategoria} rolarParaVitrine={rolarParaVitrine}/>

     
     
       {/* Vitrine: Grid responsivo (1 col mobile, 2 tablet, 4 desktop). 
           O "scroll-mt-32" evita que o Header fixo cubra os perfumes ao rolar a tela. */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 px-4 scroll-mt-32" id="vitrine" >
        
        {/* Percorre a lista de perfumes já filtrados e renderiza um card para cada um */}
        {perfumesFiltrados.map((perfume) => (
            <PerfumeCard key={perfume.id} perfume={perfume} />
        ))}
      </div> 
    </div>
  );
}