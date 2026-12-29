import { graphql } from './__generated__'

export const SEARCH_AUTHOR_FIELDS = graphql(`
  fragment SearchAuthorFields on Author {
    id
    name
    surname
  }
`)

export const SEARCH_BOOK_FIELDS = graphql(`
  fragment SearchBookFields on Book {
    id
    title
  }
`)

export const SEARCH_SERIES_FIELDS = graphql(`
  fragment SearchSeriesFields on Series {
    id
    title
  }
`)

export const SEARCH_IN_BOOKS_AND_AUTHORS = graphql(`
  query SearchInBooksAndAuthors($searchString: String!) {
    search(searchString: $searchString) {
      __typename
      ... on Book {
        ...SearchBookFields
      }
      ... on Author {
        ...SearchAuthorFields
      }
    }
  }
`)

export const SEARCH_IN_AUTHORS = graphql(`
  query SearchInAuthors($searchString: String!) {
    authors: searchInAuthors(searchString: $searchString) {
      ...SearchAuthorFields
    }
  }
`)

export const SEARCH_IN_SERIES = graphql(`
  query SearchInSeries($searchString: String!) {
    series: searchInSeries(searchString: $searchString) {
      ...SearchSeriesFields
    }
  }
`)

export const SEARCH_IN_BOOKS = graphql(`
  query SearchInBooks($searchString: String!) {
    books: searchInBooks(searchString: $searchString) {
      ...SearchBookFields
      author {
        ...SearchAuthorFields
      }
    }
  }
`)
