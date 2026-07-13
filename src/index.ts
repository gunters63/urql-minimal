import { Client, cacheExchange, fetchExchange, gql } from '@urql/core';

// Minimal urql client setup pointed at a public GraphQL API for demo purposes.
const client = new Client({
  url: 'https://countries.trevorblades.com/',
  exchanges: [cacheExchange, fetchExchange],
});

const CountryQuery = gql`
  query ($code: ID!) {
    country(code: $code) {
      name
      capital
      currency
    }
  }
`;

async function main() {
  const result = await client.query(CountryQuery, { code: 'BE' }).toPromise();

  if (result.error) {
    console.error('GraphQL error:', result.error);
    return;
  }

  console.log('Country data:', result.data.country);
}

main();
