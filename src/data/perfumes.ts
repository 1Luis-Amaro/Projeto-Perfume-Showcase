import perfume1 from '../assets/perfume1.jpg'
import perfume2 from '../assets/perfume2.jpg'
import perfume3 from '../assets/perfume3.jpg'
import perfume4 from '../assets/perfume4.jpg'
import perfume5 from '../assets/perfume5.jpg'
import perfume6 from '../assets/perfume6.jpg'
import perfume7 from '../assets/perfume7.jpg'
import perfume8 from '../assets/perfume8.jpg'
import perfume9 from '../assets/perfume9.jpg'
import perfume10 from '../assets/perfume10.jpg'
import perfume11 from '../assets/perfume11.jpg'
import perfume12 from '../assets/perfume12.jpg'

import type { Perfume } from '../types/Perfume'


export const perfumes: Perfume[] = [
    {   id: 1,
        ML:50,
        nome: 'Chanel No 5 Eau de Parfum',
        preco: 1030,
        imagem: perfume1,
        descricao: 'N°5, a verdadeira essência da feminilidade. Um bouquet floral de aldeídos, acondicionado em um frasco icônico de design minimalista. Um perfume atemporal e lendário.',
        genero: 'Feminino'
   },

     {   id: 2,
        nome: 'La vie est belle Eau de Parfum',
        ML:50,
        preco: 809,
        imagem: perfume2,
        descricao: 'Traga mais beleza para sua vida com La Vie Est Belle, a icônica fragrância feminina de Lancôme. Um buquê floral gourmand encapsulado em um sorriso de cristal. Uma declaração universal de felicidade e feminilidade vibrante. Misturando os ingredientes mais nobres, La Vie Est Belle é um perfume gourmand floral completamente inebriante.',
        genero: 'Feminino'
   },

     {   id: 3,
        nome: 'J adore',
        ML:50,
        preco: 929,
        imagem: perfume3,
        descricao: 'J adore eau de parfum é o grande perfume floral feminino da Dior. Um buquê finamente trabalhado até o último detalhe, como uma flor feita sob medida. A essência do ylang-ylang, com suas notas florais e frutadas, e a essência da Rosa Damascena da Turquia, misturam-se com a rara dupla de Jasmine Grandiflorum de Grasse e Jasmine Sambac indiano com uma sensualidade frutada e voluptuo',
        genero: 'Feminino'
   },

     {   id: 4,
        nome: 'Yves saint laurent',
        ML:50,
        preco: 783.54,
        imagem: perfume4,
        descricao: 'O Libre da Yves Saint Laurent é um Eau de Parfum feminino que celebra a liberdade como sensação e como estilo de vida. Com família olfativa Floral Quente, a fragrância equilibra a frescura da lavanda com o calor da baunilha de Madagascar e do âmbar cinzento, construindo uma assinatura sofisticada e envolvente. Criado pelos perfumistas Anne Flipo e Carlos Benaïm, o Libre é descrito pela própria YSL como a primeira lavanda floral feminina. Encontre-o na Sephora Brasil e descubra por que ele conquistou tantas admiradoras.',
        genero: 'Feminino'
   },

     {   id: 5,
        nome: 'Good Girl Eau de Parfum',
        ML:50,
        preco: 619.65,
        imagem: perfume5,
        descricao: 'Good Girl é a fragrância floral âmbar sensual original que celebra a dualidade da feminilidade moderna. O jasmim luminoso e a tuberosa cremosa contrastam com o calor viciante da fava tonka torrada e do cacau, enquanto as notas vibrantes de amêndoa e café acrescentam um toque ousado. Confiante, sofisticada e irresistivelmente sedutora, foi criada para todos os momentos em que você deseja deixar uma impressão marcante.',
        genero: 'Feminino'
   },

     {   id: 6,
        nome: 'Hypnotic Poison',
        ML:50,
        preco: 775,
        imagem: perfume6,
        descricao: 'O perfume Dior Hypnotic Poison Eau de Toilette não é uma fragrância que você usa, é uma fragrância que usa você. Com Hypnotic Poison EDT, a Maison Dior criou um mito da perfumaria moderna, através de uma fragrância magnética. Um perfume oriental arrebatador, incrivelmente sensual.',
        genero: 'Feminino'
   },
     {   id: 7,
        nome: '1 Million',
        ML:50,
        preco: 479.20,
        imagem: perfume7,
        descricao: '1 Million Eau de Toilette, uma fragrância masculina fresca, especiada e amadeirada da Rabanne. A Eau de Toilette original no icónico frasco em forma de lingote de ouro, com tangerina-vermelha, canela amadeirada e âmbar com nuances de couro. Uma excelente duração de 6 a 8 horas na pele, ideal para noites, encontros e para a estação de outono-inverno.',
        genero: 'Masculino'
   },
   {   id: 8,
        nome: 'Acqua di Giò Eau de Toilette',
        ML:50,
        preco: 508.30,
        imagem: perfume8,
        descricao: 'Sua composição aquática e cítrica abre com a luminosidade da bergamota da Calábria e da tangerina verde, evoluindo para um coração aromático com notas de jasmim e a profundidade do patchouli da Indonésia.',
        genero: 'Masculino'
   },
      {   id: 9   ,
        nome: 'Bad Boy Cobalt Elixir',
        ML:50,
        preco: 424,
        imagem: perfume9,
        descricao: 'O Perfume Bad Boy Cobalt Elixir, de Carolina Herrera, é uma interpretação mais vigorosa e pujante da linha Bad Boy, refletindo a dualidade da masculinidade contemporânea. Apresentado em um frasco degradê fumegante, esta fragrância combina notas audaciosas de sálvia, trufa negra e madeira resinosa, oferecendo uma experiência distintiva e memorável. Acrescenta um toque de sensualidade, potência e prestígio ao seu dia a dia.',
        genero: 'Masculino'
   },
     {   id: 10,
        nome: 'Jean Paul Gaultier Ultra Male',
        ML:75,
        preco: 535.20,
        imagem: perfume10,
        descricao: 'Jean Paul Gaultier deu vida aos homens dos mares, com sede de poder e malandros o suficiente para conquistar seus objetivos com toda sedução e charme inerentes a eles. A brisa salgada alimenta o espírito aventureiro de quem não tem medo de se perder em busca de si.',
        genero: 'Masculino'
   },
      {   id: 11,
        nome: 'Invictus Parfum',
        ML:75,
        preco: 559.20,
        imagem: perfume11,
        descricao: 'Erga-se à grandeza e liberte o herói épico que existe dentro de você, com o novo INVICTUS PARFUM de Rabanne. Capture a sua lenda interior e conquiste alturas divinas. Elaborado com ingredientes excepcionais, Invictus Parfum é uma fragrância poderosa aromática, amadeirada e aquática.',
        genero: 'Masculino'
   },
      {   id: 12,
        nome: '212 Men NYC',
        ML:75,
        preco: 492.15,
        imagem: perfume12,
        descricao: '212 Men NYC é uma fragrância aromática floral amadeirada fresca com o autêntico estilo de Nova York – vibrante, moderna e naturalmente elegante. Uma combinação luminosa de folhas cítricas, pétalas de gardênia e sândalo cria um rastro refinado, limpo e fácil de usar todos os dias. Feita para dias de trabalho, fins de semana, manhãs na cidade e qualquer momento em que você queira se sentir confiante e impecável.',
        genero: 'Masculino'
   },

]

