import { useState } from "react";
import type { Perfume } from "../types/Perfume";
import type { ItemCarrinho } from "../types/ItemCarrinho";
import { CarrinhoContext} from "./useCarrinho";

// O Provider é o "abraço" que envolve o app, provendo o estado do carrinho para todos os componentes filhos.
export function CarrinhoProvider({children}:{children : React.ReactNode}) { 

    // Estado que guarda a lista de itens. O tipo ItemCarrinho estende o Perfume adicionando a quantidade.
    const [itens, setItens ] = useState<ItemCarrinho[]>([]) 

    function adicionarAoCarrinho(perfume: Perfume) { 
                // Atualiza o estado baseado no valor anterior (prevItens/itemsAntigos)
        setItens ((itemsAntigos) => {
             // 1. Verifica se o perfume já existe no carrinho
            const itemExiste = itemsAntigos.find(item => item.id === perfume.id) 

            if(itemExiste){  // 2. Se já existe: percorre a lista e, ao encontrar o item, incrementa a quantidade.
                return itemsAntigos.map(item => item.id === perfume.id ?{...item, quantidade: item.quantidade + 1}:item //percorro cada item, pego o item antigo e adiciono mais 1

                )
            }
            // 3. Se não existe: adiciona o novo perfume ao final da lista com quantidade 1.
            return [...itemsAntigos, {...perfume, quantidade:1}] 
        })
    }

   function removerDoCarrinho(id: number) {  // Função que remove/diminui a quantidade de um item
    setItens((itemsAntigos) => {// Atualiza o estado baseado no valor anterior (prevItens/itemsAntigos)
        return itemsAntigos.map(item => { //1. percorro pela lista dos meu itens e verifico se id selecionado é o mesmo id do item atual
            if(item.id === id){ // 2. Se encontrar o item com o ID correspondente
                return {...item, quantidade: item.quantidade -1} // 3. Cria uma cópia do item, mas diminui 1 na quantidade
            }
            return item // 4. Se não for o item, retorna ele intacto
        }).filter(item => item.quantidade > 0)// 5. No final, remove os itens cuja quantidade chegou a zero
    })    
    
   }

   function limparCarrinho(){ //função de limpar limpar o carrinho
    setItens([]) // Reseta o estado para um array vazio, esvaziando o carrinho por completo
   }

     // O Provider injeta o estado (itens) e as ações (funções) no contexto.
   // O {children} garante que tudo o que estiver dentro do Provider (o app inteiro) receba esses dados.
   return( 
    <CarrinhoContext.Provider value={{itens, adicionarAoCarrinho, removerDoCarrinho,limparCarrinho}}>
        {children}
    </CarrinhoContext.Provider>

) 
}

