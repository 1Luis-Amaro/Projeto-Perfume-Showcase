import type { Perfume } from "./Perfume";

// Cria uma interseção: o ItemCarrinho tem todas as propriedades do Perfume 
// e adiciona a propriedade 'quantidade' para controlar quantas unidades o cliente escolheu.
export type ItemCarrinho = Perfume &{
    quantidade: number,

}

