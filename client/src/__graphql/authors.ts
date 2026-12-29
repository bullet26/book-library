import { graphql } from './__generated__'

export const AUTHOR_CARD_FIELDS = graphql(`
  fragment AuthorCardFields on Author {
    id
    name
    surname
    portraitThumbnail
  }
`)

export const AUTHOR_BOOK_PREVIEW_FIELDS = graphql(`
  fragment AuthorBookPreviewFields on Book {
    id
    title
    bookCoverThumbnail
    rating
  }
`)

export const AUTHOR_SERIES_FIELDS = graphql(`
  fragment AuthorSeriesFields on Series {
    title
    booksInSeries {
      ...AuthorBookPreviewFields
    }
  }
`)

export const ALL_AUTHORS = graphql(`
  query GetAllAuthors($page: Int, $limit: Int) {
    getAllAuthors(page: $page, limit: $limit) {
      authors {
        ...AuthorCardFields
      }
      totalCount
    }
  }
`)

export const ONE_AUTHOR_BY_ID = graphql(`
  query GetOneAuthorById($id: ID!) {
    author: getOneAuthor(id: $id) {
      name
      surname
      portrait
      series {
        ...AuthorSeriesFields
      }
      booksWithoutSeries {
        ...AuthorBookPreviewFields
      }
    }
  }
`)

export const CREATE_AUTHOR = graphql(`
  mutation CreateAuthor($input: AuthorInput!) {
    authorInfo: createAuthor(input: $input) {
      surname
      name
    }
  }
`)

export const ALL_AUTHORS_BY_BOOKS_COUNT = graphql(`
  query GetAllAuthorsByBooksCount($page: Int, $limit: Int) {
    getAllAuthorsByBooksCount(page: $page, limit: $limit) {
      authors {
        id
        name
        surname
        portraitThumbnail
        count
      }
      totalCount
    }
  }
`)
