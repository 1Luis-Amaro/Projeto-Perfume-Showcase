import { Link, useParams } from "react-router-dom";
import { perfumes } from "../data/perfumes";
import { BiLogoWhatsapp } from "react-icons/bi";
 
export function PerfumeDetalhes() {
  // Pega o ID do perfume a partir da URL (ex: /perfume/2)
  const { id } = useParams();
  
  // Procura o perfume correspondente na lista (convertendo o ID da URL para número)
  const perfumeEncontrado = perfumes.find((perfume) => perfume.id === Number(id));
  
  // Se o ID não existir na lista, exibe uma mensagem de erro
  if (!perfumeEncontrado) return <h1>Perfume não encontrado</h1>;
  
  return (
    // Container principal do cartão, centralizado com fundo cinza e sombra
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-10 items-center bg-gray-100 shadow-xl rounded-2xl p-8 my-10 overflow-hidden">
      
      {/* Lado esquerdo: imagem do perfume */}
      <div className="w-full md:w-1/2 flex justify-center rounded-2xl p-6">
        <img src={perfumeEncontrado.imagem} alt="" className="w-64 h-64 object-contain" />
      </div>

      {/* Lado direito: informações do produto */}
      <div className="max-w-md">
        {/* Nome do perfume */}
        <h1 className="text-3xl text-gray-900 font-semibold mb-6 leading-tight tracking-wide">{perfumeEncontrado.nome}</h1>
        
        {/* Descrição do perfume */}
        <p className="text-gray-600 mb-8"> {perfumeEncontrado.descricao} </p>
        
        {/* Área de volume e preço (separada do resto por uma borda superior) */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6 border-t pt-4 ">
          {/* Volume em ML*/}
          <span className="text-base py-1">{perfumeEncontrado.ML} ML</span>
          {/* Preço formatado */}
          <p>Valor R${perfumeEncontrado.preco}</p>
        </h2>

        {/* Link para o WhatsApp (abre em nova aba com a mensagem pré-preenchida) */}
        {/* CLASSES ACTIVE ADICIONADAS AQUI NO BOTÃO INTEIRO */}
        <a 
          target="_blank" 
          rel="noopener noreferrer" 
          href={`https://wa.me/5519992686115?text=${encodeURIComponent("Olá, tenho interesse no perfume " + perfumeEncontrado.nome)}`} 
          className="bg-green-500 text-white rounded-lg hover:bg-green-600 active:bg-green-700 active:scale-95 transition py-3 px-6 mt-6 text-center flex justify-center gap-2 items-center w-full text-lg"
        >
          Comprar no Whatsapp  <BiLogoWhatsapp className="w-5 h-5"/>
        </a>
        
        {/* Botão para voltar à página inicial */}
        {/* CLASSES ACTIVE ADICIONADAS AQUI NO BOTÃO VOLTAR */}
        <Link 
          to="/" 
          className="flex items-center justify-center w-full mt-3 py-3 border border-gray-300 rounded-lg text-gray-600 hover:bg-rose-500 hover:text-white active:bg-rose-600 active:scale-95 transition duration-300 ease-in-out text-sm font-medium"
        >
          Voltar
        </Link>
      </div>
    </div>
  );
}