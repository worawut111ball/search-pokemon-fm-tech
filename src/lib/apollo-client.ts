import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client/core";

const POKEMON_API_URL = "https://graphql-pokemon2.vercel.app";

function createApolloClient() {
  return new ApolloClient({
    link: new HttpLink({
      uri: POKEMON_API_URL,
    }),
    cache: new InMemoryCache({
      typePolicies: {
        Query: {
          fields: {
            pokemon: {
              // Cache pokemon by name for efficient lookups
              keyArgs: ["name"],
            },
          },
        },
        Pokemon: {
          keyFields: ["id"],
        },
      },
    }),
    defaultOptions: {
      query: {
        fetchPolicy: "cache-first",
      },
    },
  });
}

// Singleton for client-side
let apolloClientInstance: ApolloClient | null = null;

export function getApolloClient() {
  if (typeof window === "undefined") {
    // Server-side: always create new client
    return createApolloClient();
  }

  // Client-side: reuse existing client
  if (!apolloClientInstance) {
    apolloClientInstance = createApolloClient();
  }

  return apolloClientInstance;
}

export default getApolloClient;
