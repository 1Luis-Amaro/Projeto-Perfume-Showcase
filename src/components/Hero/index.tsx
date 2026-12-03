// Define o "molde" das propriedades (props) que o componente Hero vai receber
type Herotype = {
  // Função que atualiza a categoria selecionada (ex: 'Todos', 'Masculino', etc.)
  setCategoria: (valor: string) => void;

  // Função responsável por fazer a tela rolar suavemente até a seção da vitrine
  rolarParaVitrine: () => void;
};

export function Hero({ setCategoria, rolarParaVitrine }: Herotype) {
  return (
    // Seção principal (Hero) que ocupa no mínimo 86% da altura da tela (min-h-[86vh])
    // Centraliza o conteúdo tanto na vertical quanto na horizontal
    <section className="min-h-[86vh] flex flex-col items-center justify-center text-center px-4">
      <div className=" flex flex-col items-center">
        {/* Título principal com tamanhos responsivos (menor no celular, maior no PC) */}
        <h2 className="text-3xl md:text-5xl px-4  font-bold text-gray-900 mb-15">
          Descubra a sua fragrância ideal
        </h2>

        {/* Subtítulo descritivo com cor mais suave para dar hierarquia visual */}
        <p className="text-gray-600 text-base md:text-lg px-6 mb-20 ">
          Perfumes importados com as melhores notas
        </p>

        {/* Botão de Call to Action (CTA). 
                    Ao clicar, reseta a categoria para 'Todos' e rola a tela até a vitrine */}
        <button
          onClick={() => {
            setCategoria("Todos");
            rolarParaVitrine();
          }}
          className="bg-black text-white px-8 rounded hover:bg-gray-800 duration-300 inline-block mt-8 no-underline py-3 cursor-pointer hover:scale-105 transition hover:shadow-md active:scale-95"
        >
          Ver Coleção
        </button>
      </div>
    </section>
  );
}
