import { BiMenu } from "react-icons/bi";
import { useEffect } from "react";
import { useRef, useState } from "react";
import { BiX } from "react-icons/bi";

type HeaderType = { //crio meu type para padronizar meu código 
  categoria?: string,
  setCategoria: (valor: string) => void,
  rolarParaVitrine: () => void,

}

export function Header({categoria, setCategoria, rolarParaVitrine}:HeaderType) { //crio minha header com props
    const [menuAberto, setMenuAberto] = useState(false) //estado do menu aberto
    const menuRef = useRef<HTMLDivElement>(null) //guardo meu estado de refe para quando ele for chamado eu usar da forma que quero

    
      useEffect(()=> { // Cria um efeito colateral para gerenciar o clique fora do menu
    function handleClickFora(e: MouseEvent){ /// Função que verifica se o clique ocorreu fora do menu
      const element = e.target as Node // e.target é o elemento clicado. O "as Node" garante ao TS que podemos usar o .contains()
      if(menuAberto && !menuRef.current?.contains(element)){  setMenuAberto(false)}// Se o menu está aberto E o clique NÃO foi dentro da div do menu (menuRef), então fecha o menu
 
    }
    document.addEventListener('click', handleClickFora)   // Adiciona o "ouvinte" na tela inteira para capturar cliques
    return ()=> {document.removeEventListener('click', handleClickFora)}   // Função de "limpeza": remove o ouvinte quando o componente desmonta ou a dependência muda 
  },[menuAberto]) // O efeito só roda de novo se o estado do menu muda


   

    return (
    // Header principal com layout fixo no topo
    <header className="flex justify-between items-center px-10 py-6 bg-gray-50 sticky top-0 z-50 border-b border-b-white shadow-xl/10" >
      
      {/* Logotipo/Nome da loja */}
      <h1 className="text-3xl font-bold font-serif">RenataBotaro</h1>
      
      {/* Menu Horizontal - Visível apenas em telas médias (md) e maiores */}
      <div className="hidden md:flex gap-8" >
        <div className="flex gap-8 " >
          {/* Botão "Todos": aplica estilo condicional se estiver ativo */}
          <button 
            onClick={() => { setCategoria('Todos'); setMenuAberto(false); rolarParaVitrine() }} 
            className={`${categoria === 'Todos' ? 'bg-gray-900 text-white rounded-sm p-3 hover:text-white transition delay-50 duration-300 ease-in-out' : ''} text-gray-600 hover:text-black transition cursor-pointer`}
          >
            Todos
          </button>

          {/* Botão "Masculino" */}
          <button 
            onClick={() => { setCategoria('Masculino'); setMenuAberto(false); rolarParaVitrine() }} 
            className={`${categoria === 'Masculino' ? 'bg-gray-900 text-white rounded-sm p-3 hover:text-white transition delay-50 duration-300 ease-in-out' : ''} text-gray-600 hover:text-black transition cursor-pointer`}
          >
            Masculino
          </button>

          {/* Botão "Feminino" */}
          <button 
            onClick={() => { setCategoria('Feminino'); setMenuAberto(false); rolarParaVitrine() }} 
            className={`${categoria === 'Feminino' ? 'bg-gray-900 text-white rounded-sm p-3 hover:text-white transition delay-50 duration-300 ease-in-out' : ''} text-gray-600 hover:text-black transition cursor-pointer`}
          >
            Feminino
          </button>
        </div>
      </div>

      {/* Menu Mobile - Visível apenas em telas pequenas */}
      <div className="relative md:hidden" ref={menuRef}>
        
        {/* Botão que alterna o menu (hambúrguer ou X) */}
        <button 
        //Interruptor: stopPropagation evita que o clique chegue ao document (impedindo o menu de fechar sozinho) e o '!' inverte o estado para abrir/fechar
          onClick={(e) => { e.stopPropagation(); setMenuAberto(!menuAberto); }} 
          className="px-2 py-2 shadow-md hover:bg-gray-100 rounded-full"
        >
          {menuAberto ? <BiX /> : <BiMenu />}
        </button>

        {/* Renderização condicional do dropdown do menu mobile */}
        {menuAberto && (
          <div className="absolute right-0 mt-2 z-10 bg-white rounded-lg shadow-lg w-48 p-2 flex flex-col" >
            <button 
              onClick={() => { setCategoria('Todos'); setMenuAberto(false); rolarParaVitrine() }} 
              className="w-full text-left px-10 py-2 hover:bg-gray-800 hover:text-white transition delay-50 duration-300 ease-in-out"
            >
              Todos
            </button>
            <button 
              onClick={() => { setCategoria('Masculino'); setMenuAberto(false); rolarParaVitrine() }} 
              className="w-full text-left px-10 py-2 hover:bg-gray-800 hover:text-white transition delay-50 duration-300 ease-in-out"
            >
              Masculino
            </button>
            <button 
              onClick={() => { setCategoria('Feminino'); setMenuAberto(false); rolarParaVitrine() }} 
              className="w-full text-left px-10 py-2 hover:bg-gray-800 hover:text-white transition delay-50 duration-300 ease-in-out"
            >
              Feminino
            </button>
          </div>
        )}
      </div>
    </header>
  )
}