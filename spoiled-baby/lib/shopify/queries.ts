import { PRODUCT_CARD_FRAGMENT, PRODUCT_DETAIL_FRAGMENT } from "./fragments";

export const GET_PRODUCTS_BY_COLLECTION = /* GraphQL */ `
  ${PRODUCT_CARD_FRAGMENT}
  query ProductsByCollection($handle: String!, $first: Int = 12) {
    collection(handle: $handle) {
      id
      title
      description
      seo {
        title
        description
      }
      products(first: $first) {
        nodes {
          ...ProductCardFields
        }
      }
    }
  }
`;

export const GET_PRODUCT_BY_HANDLE = /* GraphQL */ `
  ${PRODUCT_DETAIL_FRAGMENT}
  query ProductByHandle($handle: String!) {
    product(handle: $handle) {
      ...ProductDetailFields
    }
  }
`;

export const GET_BESTSELLERS = /* GraphQL */ `
  ${PRODUCT_CARD_FRAGMENT}
  query Bestsellers($first: Int = 8) {
    products(first: $first, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCardFields
      }
    }
  }
`;

export const GET_NEW_ARRIVALS = /* GraphQL */ `
  ${PRODUCT_CARD_FRAGMENT}
  query NewArrivals($first: Int = 8) {
    products(first: $first, sortKey: CREATED_AT, reverse: true) {
      nodes {
        ...ProductCardFields
      }
    }
  }
`;

export const GET_ALL_PRODUCT_HANDLES = /* GraphQL */ `
  query AllProductHandles($first: Int = 250) {
    products(first: $first) {
      nodes {
        handle
        updatedAt
      }
    }
  }
`;
