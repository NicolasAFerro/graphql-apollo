import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";  
import { readFileSync } from "fs";
import path from "path";
import { gql } from "graphql-tag";
import { resolvers } from "./resolvers";
import { ListingAPI } from "./datasources/listing-api";

// The gql utility we're importing is a tagged template literal,
//  used for wrapping GraphQL strings like the schema definition we're 
// about to import! This converts GraphQL strings into the format that 
// Apollo libraries expect when working with operations and schemas,
const typeDefs = gql(
  readFileSync(path.resolve(__dirname, "./schema.graphql"), {
    encoding: "utf-8",
  })
); 

async function startApolloServer() {
  const server = new ApolloServer({ typeDefs, resolvers });

  const { url } = await startStandaloneServer(server, {
    // estou provendo como contexto, para todo o meu sevidor, uma instancia de datad 
    // dataSource: new ListingAPI(), mas e se tive muita coisa? 
    // Contexto por request: dataSources usa o mesmo cache do Apollo (dedup / HTTP cache do RESTDataSource).
    context: async () => ({
      dataSources: {
        // ESSE CACHE é basicamente, nao precisa intanciar o objeto novamente 
        // pois ele ainda está alocado em memoria; pois cada requests, cria um context novo; 
        listingAPI: new ListingAPI({ cache: server.cache }),
      },
    }),
  });
  console.log(`Server is running on ${url}`);
}

startApolloServer();