// Define a estrutura (contrato) de um Perfume no sistema
export type Perfume = {
   id: number,       // Identificador único do produto
   ML: number,       // Volume do frasco em mililitros
   nome: string,     // Nome comercial do perfume
   preco: number,    // Preço unitário (apenas números, sem formatação de moeda)
   imagem: string,   // Caminho/URL da imagem do produto
   descricao: string,// Texto detalhado sobre as notas e a fragrância
   genero: string,   // Categoria (ex: 'Masculino', 'Feminino')
}