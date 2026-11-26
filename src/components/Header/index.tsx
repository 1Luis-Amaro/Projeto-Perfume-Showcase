import { BiMenu } from "react-icons/bi";
import { useEffect } from "react";
import { useRef, useState } from "react";
import { BiX } from "react-icons/bi";

type HeaderType = {
  categoria?: string,
  setCategoria: (valor: string) => void,
  rolarParaVitrine: () => void,
}

export function Header({categoria, setCategoria, rolarParaVitrine}:HeaderType) {
    const [menuAberto, setMenuAberto] = useState(false)
    const menuRef = useRef<HTMLDivElement>(null)

      useEffect(()=> {
    function handleClickFora(e: MouseEvent){
      const element = e.target as Node
      if(menuAberto && !menuRef.current?.contains(element)){  setMenuAberto(false)}
    }
    document.addEventListener('click', handleClickFora)
    return ()=> {document.removeEventListener('click', handleClickFora)}
  },[menuAberto])

    return (
    <header className="flex justify-between items-center px-10 py-6 bg-gray-50 sticky top-0 z-50 border-b border-b-white shadow-xl/10" >
      
      <h1 className="text-3xl font-bold font-serif">RenataBotaro</h1>
      
      {/* Menu Horizontal - PC */}
      <div className="hidden md:flex gap-8" >
        <div className="flex gap-8 " >
          {/* ACTIVE ADICIONADO AQUI NO BOTÃO DO PC */}
          <button 
            onClick={() => { setCategoria('Todos'); setMenuAberto(false); rolarParaVitrine() }} 
            className={`${categoria === 'Todos' ? 'bg-gray-900 text-white rounded-sm p-3 hover:text-white transition delay-50 duration-300 ease-in-out' : ''} text-gray-600 hover:text-black active:scale-95 transition cursor-pointer`}
          >
            Todos
          </button>

          <button 
            onClick={() => { setCategoria('Masculino'); setMenuAberto(false); rolarParaVitrine() }} 
            className={`${categoria === 'Masculino' ? 'bg-gray-900 text-white rounded-sm p-3 hover:text-white transition delay-50 duration-300 ease-in-out' : ''} text-gray-600 hover:text-black active:scale-95 transition cursor-pointer`}
          >
            Masculino
          </button>

          <button 
            onClick={() => { setCategoria('Feminino'); setMenuAberto(false); rolarParaVitrine() }} 
            className={`${categoria === 'Feminino' ? 'bg-gray-900 text-white rounded-sm p-3 hover:text-white transition delay-50 duration-300 ease-in-out' : ''} text-gray-600 hover:text-black active:scale-95 transition cursor-pointer`}
          >
            Feminino
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <div className="relative md:hidden" ref={menuRef}>
        
        {/* ACTIVE ADICIONADO NO BOTÃO HAMBÚRGUER */}
        <button 
          onClick={(e) => { e.stopPropagation(); setMenuAberto(!menuAberto); }} 
          className="px-2 py-2 shadow-md hover:bg-gray-100 active:bg-gray-200 active:scale-90 transition rounded-full"
        >
          {menuAberto ? <BiX /> : <BiMenu />}
        </button>

        {menuAberto && (
          <div className="absolute right-0 mt-2 z-10 bg-white rounded-lg shadow-lg w-48 p-2 flex flex-col" >
            <button 
              onClick={() => { setCategoria('Todos'); setMenuAberto(false); rolarParaVitrine() }} 
              className="active:bg-gray-200 active:scale-95 w-full text-left px-10 py-2 hover:bg-gray-800 hover:text-white transition delay-50 duration-300 ease-in-out"
            >
              Todos
            </button>
            <button 
              onClick={() => { setCategoria('Masculino'); setMenuAberto(false); rolarParaVitrine() }} 
              className="active:bg-gray-200 active:scale-95 w-full text-left px-10 py-2 hover:bg-gray-800 hover:text-white transition delay-50 duration-300 ease-in-out"
            >
              Masculino
            </button>
            <button 
              onClick={() => { setCategoria('Feminino'); setMenuAberto(false); rolarParaVitrine() }} 
              className="active:bg-gray-200 active:scale-95 w-full text-left px-10 py-2 hover:bg-gray-800 hover:text-white transition delay-50 duration-300 ease-in-out"
            >
              Feminino
            </button>
          </div>
        )}
      </div>
    </header>
  )
}