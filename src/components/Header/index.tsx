import { BiMenu } from "react-icons/bi";
import { useEffect } from "react";
import { useRef, useState } from "react";
import { BiX } from "react-icons/bi";
import { useCarrinho } from "../../contexts/useCarrinho";
import { BsCartPlus } from "react-icons/bs";
import { Link } from "react-router-dom";

// Define o contrato das props que o Header recebe da página Home
type HeaderType = {
  categoria?: string,
  setCategoria: (valor: string) => void,
  rolarParaVitrine: () => void,
}

export function Header({categoria, setCategoria, rolarParaVitrine}:HeaderType) { //função da minha header e props 
    const [menuAberto, setMenuAberto] = useState(false) // Estado que controla a visibilidade do menu dropdown no mobile
    const menuRef = useRef<HTMLDivElement>(null) // Referência para a div do menu, usada para saber se o clique foi dentro ou fora dele

      useEffect(()=> { //efeito para escutar cliques na tela inteira e fechar o menu
    function handleClickFora(e: MouseEvent){ //funcção de quando eu clico fora, passo um evento de mouse
      const element = e.target as Node // O alvo do clique (forçado como Node para o TS aceitar o .contains)
      if(menuAberto && !menuRef.current?.contains(element)){  setMenuAberto(false)}// Se o menu está aberto E o clique NÃO foi dentro da div do menu (menuRef), fecha o menu
    }
      // Adiciona o "ouvinte" de eventos no documento inteiro
    document.addEventListener('click', handleClickFora) //no meu HTML adiciono um evento para escutar o evento de clique, e quando ouvir chama minha função de fechar o menu
    return ()=> {document.removeEventListener('click', handleClickFora)}// Função de limpeza (Cleanup): remove o ouvinte quando o componente é desmontado  
  },[menuAberto]) // O efeito só roda de novo se o estado do menu mudar

  const {itens} = useCarrinho() //pego o estado do meu carrinho
  // Calcula o total de itens somando a quantidade de cada produto no carrinho
// O ".reduce()" percorre a lista, acumulando o valor da quantidade de cada item (começando do 0)
  const totalItens = itens.reduce((total, item)=> total + item.quantidade, 0) 

      return (
    // O Header em si: fixo no topo (sticky), com fundo claro, sombra e z-index alto para ficar acima dos outros elementos
    <header className="flex justify-between items-center px-10 py-6 bg-gray-50 sticky top-0 z-50 border-b border-b-white shadow-xl/10" >
      
      {/* Logotipo/Nome da marca */}
      <h1 className="text-3xl font-bold font-serif">RenataBotaro</h1>
      
      {/* ================= MENU HORIZONTAL (DESKTOP) ================= */}
      {/* Visível apenas em telas médias/grandes (hidden md:flex) */}
      <div className="hidden md:flex gap-8 " >
        
        {/* Link do Carrinho para Desktop com efeito de flutuação e o balão de quantidade */}
        <Link to="/carrinho" className="relative p-2 ease-in-out hover:-translate-y-1 hover:scale-100 transition delay-75 " >
          <BsCartPlus className="text-2xl "/> 
          {/* Renderização condicional: o balão vermelho só aparece se houver itens no carrinho */}
          {totalItens > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ">
              {totalItens}
            </span>
          )}
        </Link>

        {/* Botões de Categoria do Desktop */}
        <div className="flex gap-8 " >
          
          <button 
            onClick={() => { setCategoria('Todos'); setMenuAberto(false); rolarParaVitrine() }} 
            // Classes condicionais: aplica o fundo escuro apenas no botão que corresponde à categoria atual
            className={`${categoria === 'Todos' ? 'bg-gray-900 text-white rounded-sm p-3' : ''} text-gray-600 active:scale-95 active:bg-gray-200 transition duration-100 touch-manipulation cursor-pointer delay-50 ease-in-out hover:-translate-y-1 hover:scale-100`}
          >
            Todos
          </button>

          <button 
            onClick={() => { setCategoria('Masculino'); setMenuAberto(false); rolarParaVitrine() }} 
            className={`${categoria === 'Masculino' ? 'bg-gray-900 text-white rounded-sm p-3' : ''} text-gray-600 active:scale-95 active:bg-gray-200 transition duration-100 touch-manipulation cursor-pointer delay-50 ease-in-out hover:-translate-y-1 hover:scale-100`}
          >
            Masculino
          </button>

          <button 
            onClick={() => { setCategoria('Feminino'); setMenuAberto(false); rolarParaVitrine() }} 
            className={`${categoria === 'Feminino' ? 'bg-gray-900 text-white rounded-sm p-3' : ''} text-gray-600 active:scale-95 active:bg-gray-200 transition duration-100 touch-manipulation cursor-pointer delay-50 ease-in-out hover:-translate-y-1 hover:scale-100`}
          >
            Feminino
          </button>

        </div>
      </div>

    
      {/* ================= MENU MOBILE ================= */}
      {/* Visível apenas em telas pequenas (relative md:hidden). A ref={menuRef} amarra o clique fora a esta div */}
      <div className="relative md:hidden flex items-center gap-2 px-2" ref={menuRef}>
        
        {/* Botão Hambúrguer (Abre/Fecha o menu) */}
        <button 
          onClick={(e) => { e.stopPropagation(); setMenuAberto(!menuAberto); }} 
          className="px-2 py-2 shadow-md md:hover:bg-gray-100 active:bg-gray-200 active:scale-90 transition duration-100 touch-manipulation rounded-full"
        >
          {/* Troca o ícone baseado no estado do menu */}
          {menuAberto ? <BiX /> : <BiMenu />}
        </button>

        {/* Link do Carrinho para Mobile com balão de quantidade */}
        <Link to="/carrinho" className="relative px-2">
          <BsCartPlus className="text-2xl"/>
          {totalItens > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {totalItens}
            </span>
          )}
        </Link>

        {/* Dropdown do Menu Mobile: renderizado apenas se menuAberto for true */}
        {menuAberto && (
          <div className="absolute right-0 mt-2 z-10 bg-white rounded-lg shadow-lg w-48 p-2 flex flex-col" >
            
            <button 
              onClick={() => { setCategoria('Todos'); setMenuAberto(false); rolarParaVitrine() }} 
              className="active:bg-gray-200 active:scale-95 w-full text-left px-10 py-2 md:hover:bg-gray-800 md:hover:text-white transition duration-100 touch-manipulation"
            >
              Todos
            </button>
            
            <button 
              onClick={() => { setCategoria('Masculino'); setMenuAberto(false); rolarParaVitrine() }} 
              className="active:bg-gray-200 active:scale-95 w-full text-left px-10 py-2 md:hover:bg-gray-800 md:hover:text-white transition duration-100 touch-manipulation"
            >
              Masculino
            </button>
            
            <button 
              onClick={() => { setCategoria('Feminino'); setMenuAberto(false); rolarParaVitrine() }} 
              className="active:bg-gray-200 active:scale-95 w-full text-left px-10 py-2 md:hover:bg-gray-800 md:hover:text-white transition duration-100 touch-manipulation"
            >
              Feminino
            </button>
            
          </div>
        )}
      </div>
    </header>
  )
}