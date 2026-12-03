// Função utilitária (Helper) que formata um número para o padrão de moeda brasileiro
export function formatarMoeda (valor: number) {
    
    // O toLocaleString converte o número em string formatada de acordo com as regras do Brasil (pt-BR).
    // O objeto de configuração define o estilo como 'currency' (moeda) e a moeda como 'BRL' (Real).
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
        
}