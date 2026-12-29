import { graphql } from './__generated__'

export const BOOK_PREVIEW_FIELDS = graphql(`
  fragment BookPreviewFields on Book {
    id
    title
    rating
    bookCoverThumbnail
  }
`)

export const BOOK_AUTHOR_FIELDS = graphql(`
  fragment BookAuthorFields on Author {
    id
    name
    surname
  }
`)

export const ONE_BOOK_BY_ID = graphql(`
  query GetOneBookById($id: ID!) {
    book: getOneBook(id: $id) {
      id
      author {
        ...BookAuthorFields
      }
      title
      rating
      series {
        title
        booksInSeries {
          ...BookPreviewFields
        }
      }
      description
      readDate {
        readEnd
      }
      tags {
        ...TagFields
      }
      bookCover
      isAdditionalMediaExist
      notes
    }
  }
`)

export const ONE_BOOK_PLOT = graphql(`
  query GetOneBookPlot($bookID: ID!) {
    book: getOneBookPlot(bookID: $bookID) {
      id
      plot
    }
  }
`)

export const ALL_BOOKS = graphql(`
  query GetBooks($page: Int, $limit: Int, $filter: BookFilterInput, $sort: BookSortBy) {
    getBooks(page: $page, limit: $limit, filter: $filter, sort: $sort) {
      books {
        ...BookPreviewFields
        readDate {
          readEnd
        }
        author {
          name
          surname
        }
      }
      totalCount
    }
  }
`)

export const CREATE_BOOK = graphql(`
  mutation CreateBook($input: BookInput!) {
    bookInfo: addBook(input: $input) {
      title
      author {
        name
        surname
      }
    }
  }
`)

export const CREATE_READ_DATE = graphql(`
  mutation CreateReadDate($input: ReadDateInput!) {
    bookInfo: addReadDate(input: $input) {
      readEnd
      books {
        title
      }
    }
  }
`)

export const UPDATE_BOOK_PLOT = graphql(`
  mutation UpdateBookPlot($input: UpdateBookPlotInput!) {
    bookInfo: updateBookPlot(input: $input) {
      id
      plot
    }
  }
`)

export const ALL_MEDIA_FOR_BOOK = graphql(`
  query GetMediaForBook($id: ID!) {
    book: getOneBook(id: $id) {
      id
      title
      media: additionalMedia {
        video {
          id
          type
          url
        }
        image {
          id
          url
          type
        }
      }
    }
  }
`)
