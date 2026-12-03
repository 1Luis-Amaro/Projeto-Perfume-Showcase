import { Link } from "react-router-dom";
import { useCarrinho } from "../contexts/useCarrinho";
import { BsCart3, BsFillTrash3Fill } from "react-icons/bs";
import { formatarMoeda } from "../helpers/FormatarMoeda";

export function Carrinho() {
    const { itens, removerDoCarrinho } = useCarrinho(); //importe itens e função de remover carrinho

    if(itens.length === 0) { //se o tamanho do item for igual 0 (não tem item)
        return ( //retorno uma div com mensagem de quem não tem nenhum item no carrinho
            <div className="flex flex-col items-center">
                <div className="border py-8 px-6 bg-gray-100 my-20 rounded-lg shadow-sm hover:scale-105 transition hover:shadow-md active:scale-95">
                    <h1 className="font-serif text-gray-800 max-w-5xl pb-20 pt-20 text-4xl md:text-5xl text-center mx-auto">
                        Seu carrinho está vazio no momento. Que tal explorar nossa coleção exclusiva e encontrar a fragrância perfeita para você?
                    </h1>
                    {/**coloco também um Link do meu react-router para voltar para minha pagina inicial */}
                    <Link to="/" className="flex items-center justify-center w-full max-w-xs mx-auto py-3 border border-gray-700 rounded-lg text-gray-600 hover:bg-rose-500 hover:text-white active:bg-rose-600 active:scale-95 transition duration-300 ease-in-out text-sm font-medium">
                        Voltar
                    </Link>
                </div>
            </div>
        )
    }

// Calcula o valor total da compra: para cada item, multiplica o preço pela quantidade e soma ao acumulador
    const valorTotal = itens.reduce((total, item) => total + (item.preco * item.quantidade), 0);

     return (
    // Container principal da página do carrinho, com largura máxima e centralizado
    <div className="max-w-4xl mx-auto p-4 md:p-6 my-10">
      
      {/* Título da página com o ícone do carrinho */}
      <h1 className="flex flex-row justify-start items-center gap-4 py-4 pb-10 text-4xl md:text-5xl">
        Seu Carrinho <BsCart3/> 
      </h1>

      {/* Percorre a lista de itens e renderiza um card para cada perfume */}
      {itens.map((item) => (
        // O 'key' é obrigatório para o React identificar cada item da lista de forma única
        <div key={item.id} className="flex flex-row items-center justify-between gap-4 bg-gray-100 p-4 md:p-5 mb-4 rounded-lg shadow-sm hover:scale-105 transition hover:shadow-md active:scale-95 cursor-pointer">
          
          {/* Imagem do produto com tamanhos responsivos (menor no celular, maior no PC) */}
          <img src={item.imagem} alt={item.nome} className="w-20 h-20 md:w-24 md:h-24 object-contain"/>
          
          {/* Bloco de informações do produto (Nome, Preço e Quantidade) */}
          <div className="flex flex-col items-start flex-1">
            <h2 className="text-sm md:text-base">{item.nome}</h2>
            <p className="font-bold text-base md:text-lg">{formatarMoeda(item.preco)}</p>
            <span className="text-sm text-gray-500">
              {item.quantidade}X {/* Mostra quantas unidades deste perfume estão no carrinho */}
            </span>
          </div> 

          {/* Botão de remover/diminuir a quantidade do item */}
          <button onClick={() => removerDoCarrinho(item.id)}>
            <BsFillTrash3Fill className="text-red-500 hover:text-red-700 transition cursor-pointer w-8 h-7 md:w-10 hover:scale-105 active:scale-95"/> 
          </button>  
        </div>
      ))}

      {/* Exibe o valor total calculado da compra, formatado como moeda */}
      <h2 className="text-2xl font-bold mt-8 block text-center">
        Total: {formatarMoeda(valorTotal)}
      </h2>

      {/* Link que monta a mensagem do WhatsApp com os itens, quantidades e o valor total */}
      <a target="_blank" rel="noopener noreferrer" href={`https://wa.me/5519992686115?text=${encodeURIComponent(`Olá, quero comprar: ${itens.map(item => `${item.quantidade}x ${item.nome}`).join(', ')}. Total: R$ ${valorTotal}`)}`} className="block text-center bg-green-500 text-white w-full py-4 rounded-lg mt-4 hover:bg-green-600 hover:scale-105 transition hover:shadow-md active:scale-95 text-lg font-bold">
        Finalizar no Whatsapp
      </a>
      
      {/* Botão para retornar à página inicial (vitrine de perfumes) */}
      <Link to="/" className="flex items-center justify-center w-full mt-3 py-3 border border-gray-700 rounded-lg text-gray-600 hover:bg-rose-500 hover:text-white active:bg-rose-600 duration-300 ease-in-out text-sm font-medium hover:scale-105 transition hover:shadow-md active:scale-95">
        Voltar
      </Link>
    </div>
  )
}