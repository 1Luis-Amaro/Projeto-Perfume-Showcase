import { createContext, useContext } from "react"
import type { Perfume } from "../types/Perfume"
import type { ItemCarrinho } from "../types/ItemCarrinho"

export type CarrinhoContextType = { //type do meu contexto
    itens: ItemCarrinho[], // O estado global (lista de itens)
    adicionarAoCarrinho: (perfume: Perfume) => void, // Ação para adicionar
    removerDoCarrinho: (id: number) => void // Ação para remover (ou diminuir)
    limparCarrinho: () => void // Ação para esvaziar tudo
}

export const CarrinhoContext = createContext<CarrinhoContextType | undefined>(undefined) // Cria o Contexto começando como 'undefined' para forçar o uso do Provider

export function useCarrinho() {// Hook customizado: cria um atalho para consumir o contexto sem importar o useContext em todo lugar
    const context = useContext(CarrinhoContext)//pego o hook de usar o contexto e passo o contexto que criei 
     // Proteção: garante que o Hook só seja usado se o Provider estiver abraçando o componente
    if(!context){
        throw new Error("useCarrinho precisa estar dentro do Carrinho provider") //lanço um erro com uma mensagem 
    }

    return context //por fim retorno o meu contexto criado
}