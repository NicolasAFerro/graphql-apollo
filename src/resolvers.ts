// Context value é como os resolver acessa o estado global, tipo o query  
// client do tanstack. Da  para fazer uma analogia de inejcao de depencia, o gpt 
//falou ; 
//parent: é o resultado do campo pai retornado para o resolver do campo filho. Bom para cadeias 
//args: são os argumentos passados para o resolver. Bom para filtros, paginação, etc./query args do rest
//info: é o objeto de informações do GraphQL, como nome de campos, paht from rot to leaves 
//parent: any, args: any, contextValue: any, info: any
import { Resolvers } from "./types"; 
import { validateFullAmenities } from "./helpers";

export const resolvers: Resolvers = {
  Query: {
    featuredListings: (_, __, { dataSources }) => {
      return dataSources.listingAPI.getFeaturedListings();
    },
    listing: (_, { id }, { dataSources }) => {
      return dataSources.listingAPI.getListing(id);
    },
  },
  //Podemos fazer um resolver desacoplado para qualquer campo no nosso schema; 
  //Como o graphql resolver as query functions em paralelo, funciona igual  
  // a doc. O conceito de resolver chain é o do parent(mains um argumento); 
  //o basic de scalar type, nao precisaria, pois já pode ser acessado direnteament dentro do objeto; 
//No resolvers você só está dizendo: “quando o valor for do tipo Listing e o cliente pedir o campo amenities, use esta função.”
// Quem faz isso é o proprio motor do graphql (apollo server) 
//Listing no objeto resolvers não é uma função que você importa — é só a chave que o Apollo usa para achar os resolvers de campos do tipo Listing no schema;  
//É parecido com um roteador: você não faz Listing() no index.ts; você registra rotas. Quando a “requisição” (a query) precisa do campo amenities em um nó Listing, o motor roteia para o handler que você colocou em Listing.amenitie
  Listing: {
    amenities: ({ id, amenities }, _, { dataSources }) => { 
      return validateFullAmenities(amenities)
        ? amenities
        : dataSources.listingAPI.getAmenities(id);
    },
  }, 
  Mutation: { 
    createListing: async (_, { input }, { dataSources }) => {
      try {
        const response = await dataSources.listingAPI.createListing(input);
        return {
          code: 200,
          success: true,
          message: "Listing successfully created!",
          listing: response,
        };
      } catch (err) {
        return {
          code: 500,
          success: false,
          message: "Failed to create listing",
          listing: null,
        };
      }
    },
  }
};