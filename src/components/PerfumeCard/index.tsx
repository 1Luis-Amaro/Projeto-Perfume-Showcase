import { Link } from "react-router-dom";
import type { Perfume } from "../../types";

// Define o molde das props: o componente espera receber um objeto do tipo Perfume
type PerfumeCardType = {
  perfume: Perfume;
};

export function PerfumeCard({ perfume }: PerfumeCardType) {
  return (
    // Link do React Router que leva para a página de detalhes do perfume usando o ID
    <Link to={`/perfume/${perfume.id}`} key={perfume.id}>
      <div
        // Cartão com alinhamento à esquerda, efeito de zoom suave e sombra ao passar o mouse
        className="text-left rounded-lg p-4 flex flex-col items-center hover:scale-105 transition hover:shadow-md active:scale-95 active:bg-gray-100 active:duration-100"
      >
        {/* Imagem do perfume com tamanho fixo e proporção mantida */}
        <img src={perfume.imagem} className="w-32 h-32 object-contain mb-4" />

        {/* Container que limita o texto para não vazar do cartão */}
        <div className="w-full overflow-hidden ">
          {/* Nome do perfume com fonte serifada para dar elegância */}
          <h2 className="text-lg text- text-left w-full tracking-wide  font-serif">
            {perfume.nome}
          </h2>{" "}
          {/* Descrição limitada a 2 linhas (line-clamp-2) para manter o alinhamento dos cartões */}
          <p className="line-clamp-2 text-sm text-gray-500 mt-2 w-full overflow-hidden">
            {" "}
            {perfume.descricao}
          </p>
          {/* Preço formatado automaticamente para o padrão de moeda brasileiro (R$) */}
          <p className="text-lg font-bold text-black mt-2 w-full">
            {perfume.preco.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>
        </div>
      </div>
    </Link>
  );
}
