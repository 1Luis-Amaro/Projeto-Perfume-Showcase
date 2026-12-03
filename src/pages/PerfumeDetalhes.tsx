import { Link, useParams } from "react-router-dom";
import { perfumes } from "../data/perfumes";
import { BiLogoWhatsapp } from "react-icons/bi";
import { useCarrinho } from "../contexts/useCarrinho";
import { BsCartPlus } from "react-icons/bs";

export function PerfumeDetalhes() {
  // Pega o ID do perfume a partir da URL (ex: /perfume/2)
  const { id } = useParams();

  // Procura o perfume correspondente na lista (convertendo o ID da URL para número)
  const perfumeEncontrado = perfumes.find(
    (perfume) => perfume.id === Number(id),
  );

  const { adicionarAoCarrinho, itens } = useCarrinho();

  const totalItens = itens.reduce((total, item) => total + item.quantidade, 0);

  // Se o ID não existir na lista, exibe uma mensagem de erro
  if (!perfumeEncontrado) return <h1>Perfume não encontrado</h1>;

  return (
    <div className="pt-10"> 
      
      {/*Container principal do cartão, centralizado com fundo cinza e sombra */}
      <div className="relative max-w-4xl cursor-pointer  md:mt-0 mx-auto flex flex-col md:flex-row gap-6 items-center bg-gray-100 shadow-xl rounded-2xl p-4  my-4 overflow-hidden">
        
         <Link
          to="/carrinho"
          className="absolute top-4 right-4 rounded-md p-2 hover:shadow transition delay-50 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 z-50"
        >
          <BsCartPlus className="text-2xl" />
          {totalItens > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ">
              {totalItens}
            </span>
          )}
        </Link>

        {/* Lado esquerdo: imagem do perfume */}
        <div className="w-full md:w-1/2 flex justify-center rounded-2xl p-6">
          <img
            src={perfumeEncontrado.imagem}
            alt=""
            className="w-40 h-40 md:w-64 md:h-64"
          />
        </div>

        {/* Lado direito: informações do produto */}
        <div className=" relative max-w-md">
          {/* Nome do perfume */}
          <h1 className="text-3xl text-gray-900 font-semibold mb-6 leading-tight tracking-wide wrap-break-word pr-12">
            {perfumeEncontrado.nome}
          </h1>

          {/* Descrição do perfume */}
          <p className="text-gray-600 mb-8"> {perfumeEncontrado.descricao} </p>

          {/* Área de volume e preço (separada do resto por uma borda superior) */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-t pt-4 ">
            {/* Volume em ML*/}
            <span className="text-base py-1">{perfumeEncontrado.ML} ML</span>
            {/* Preço formatado */}
            <p>Valor R$ {perfumeEncontrado.preco}</p>
          </h2>

          {/* Link para o WhatsApp (abre em nova aba com a mensagem pré-preenchida) */}
          {/* CLASSES ACTIVE ADICIONADAS AQUI NO BOTÃO INTEIRO */}
          <button
            className="flex justify-center items-center gap-2 bg-gray-900 text-white w-full py-3 rounded-lg mt-6 hover:bg-gray-800 active:scale-95 transition hover:shadow delay-50 duration-300 ease-in-out hover:-translate-y-1 hover:scale-100"
            onClick={() => {
              adicionarAoCarrinho(perfumeEncontrado);
            }}
          >
            Adicionar ao Carrinho <BsCartPlus />
          </button>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={`https://wa.me/5519992686115?text=${encodeURIComponent("Olá, tenho interesse no perfume " + perfumeEncontrado.nome)}`}
            className="bg-green-500 text-white rounded-lg hover:bg-green-600 active:bg-green-700 active:scale-95 transition py-3 px-6 mt-6 text-center flex justify-center gap-2 items-center w-full text-lg hover:shadow delay-50 duration-300 ease-in-out hover:-translate-y-1 hover:scale-100"
          >
            Comprar no Whatsapp <BiLogoWhatsapp className="w-5 h-5" />
          </a>

          {/* Botão para voltar à página inicial */}
          {/* CLASSES ACTIVE ADICIONADAS AQUI NO BOTÃO VOLTAR */}
          <Link
            to="/"
            className="flex items-center justify-center w-full mt-3 py-3 border border-gray-300 rounded-lg text-gray-600 hover:bg-rose-500 hover:text-white active:bg-rose-600 active:scale-95 transition duration-300 ease-in-out text-sm font-medium hover:shadow delay-50 hover:-translate-y-1 hover:scale-100"
          >
            Voltar
          </Link>
        </div>
      </div>
    </div>
  );
}