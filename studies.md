The @apollo/server package provides a full-fledged, spec-compliant GraphQL server.
The graphql package provides the core logic for parsing and validating GraphQL queries.
The graphql-tag package provides the gql template literal that we'll use in a moment. 


Apollo é o runtime GraphQL (schema + execução) 


Para um servidor graphql, segundo, na metodologia de apollo server, nós temos o seguinte diagrama de camadas por enquanto; 

libs: 
"dev": "concurrently \"ts-node-dev --respawn --watch ./**/*.graphql ./src/index.ts\" \"npm run generate\"", 

"generate": "graphql-codegen --watch \"src/schema.graphql\"" 

esolver chain = caminho de funções desde a raiz (Query) até os campos folha (String, etc.), passando o resultado de uma etapa como entrada (parent) da próxima.

But we can actually define a resolver function for any field in our schema

se vou fazer uma mutations no sandbox 
mutation CreateListing($input: CreateListingInput!) {
  createListing(input: $input) {
    code
    success
    message
    listing{ 
      id
    }
  }
} 

isso aqui ë o retorno que eu quero, e nao. 


Cada resolver pode ser pensado assim: “dado o objeto pai que já foi resolvido acima, como eu preencho este campo?”
scr 
 |- datasources (camada de acesso a dados/ apis e microservicoes externos) 
 |-  context 
 |-  index.ts 
 |-  resolvers 
 |- schemas.graphql 
 |- types. 