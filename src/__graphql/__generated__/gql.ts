/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query GetMostReadBooks {\n    books: getMostReadBooks {\n      bookTitle\n      count\n      author\n    }\n  }\n": typeof types.GetMostReadBooksDocument,
    "\n  query GetMostReadAuthors {\n    authors: getMostReadAuthors {\n      name\n      surname\n      count\n    }\n  }\n": typeof types.GetMostReadAuthorsDocument,
    "\n  query GetReadStatistic($label: String!, $year: Int) {\n    statistic: getReadStatistic(label: $label, year: $year) {\n      count\n      period\n    }\n  }\n": typeof types.GetReadStatisticDocument,
    "\n  fragment AuthorCardFields on Author {\n    id\n    name\n    surname\n    portraitThumbnail\n  }\n": typeof types.AuthorCardFieldsFragmentDoc,
    "\n  fragment AuthorBookPreviewFields on Book {\n    id\n    title\n    bookCoverThumbnail\n    rating\n  }\n": typeof types.AuthorBookPreviewFieldsFragmentDoc,
    "\n  fragment AuthorSeriesFields on Series {\n    title\n    booksInSeries {\n      ...AuthorBookPreviewFields\n    }\n  }\n": typeof types.AuthorSeriesFieldsFragmentDoc,
    "\n  query GetAllAuthors($page: Int, $limit: Int) {\n    getAllAuthors(page: $page, limit: $limit) {\n      authors {\n        ...AuthorCardFields\n      }\n      totalCount\n    }\n  }\n": typeof types.GetAllAuthorsDocument,
    "\n  query GetOneAuthorById($id: ID!) {\n    author: getOneAuthor(id: $id) {\n      name\n      surname\n      portrait\n      series {\n        ...AuthorSeriesFields\n      }\n      booksWithoutSeries {\n        ...AuthorBookPreviewFields\n      }\n    }\n  }\n": typeof types.GetOneAuthorByIdDocument,
    "\n  mutation CreateAuthor($input: AuthorInput!) {\n    authorInfo: createAuthor(input: $input) {\n      surname\n      name\n    }\n  }\n": typeof types.CreateAuthorDocument,
    "\n  query GetAllAuthorsByBooksCount($page: Int, $limit: Int) {\n    getAllAuthorsByBooksCount(page: $page, limit: $limit) {\n      authors {\n        id\n        name\n        surname\n        portraitThumbnail\n        count\n      }\n      totalCount\n    }\n  }\n": typeof types.GetAllAuthorsByBooksCountDocument,
    "\n  fragment BookPreviewFields on Book {\n    id\n    title\n    rating\n    bookCoverThumbnail\n  }\n": typeof types.BookPreviewFieldsFragmentDoc,
    "\n  fragment BookAuthorFields on Author {\n    id\n    name\n    surname\n  }\n": typeof types.BookAuthorFieldsFragmentDoc,
    "\n  query GetOneBookById($id: ID!) {\n    book: getOneBook(id: $id) {\n      id\n      author {\n        ...BookAuthorFields\n      }\n      title\n      rating\n      series {\n        title\n        booksInSeries {\n          ...BookPreviewFields\n        }\n      }\n      description\n      readDate {\n        readEnd\n      }\n      tags {\n        ...TagFields\n      }\n      bookCover\n      isAdditionalMediaExist\n      notes\n    }\n  }\n": typeof types.GetOneBookByIdDocument,
    "\n  query GetOneBookPlot($bookID: ID!) {\n    book: getOneBookPlot(bookID: $bookID) {\n      id\n      plot\n    }\n  }\n": typeof types.GetOneBookPlotDocument,
    "\n  query GetBooks($page: Int, $limit: Int, $filter: BookFilterInput, $sort: BookSortBy) {\n    getBooks(page: $page, limit: $limit, filter: $filter, sort: $sort) {\n      books {\n        ...BookPreviewFields\n        readDate {\n          readEnd\n        }\n        author {\n          name\n          surname\n        }\n      }\n      totalCount\n    }\n  }\n": typeof types.GetBooksDocument,
    "\n  mutation CreateBook($input: BookInput!) {\n    bookInfo: addBook(input: $input) {\n      title\n      author {\n        name\n        surname\n      }\n    }\n  }\n": typeof types.CreateBookDocument,
    "\n  mutation CreateReadDate($input: ReadDateInput!) {\n    bookInfo: addReadDate(input: $input) {\n      readEnd\n      books {\n        title\n      }\n    }\n  }\n": typeof types.CreateReadDateDocument,
    "\n  mutation UpdateBookPlot($input: UpdateBookPlotInput!) {\n    bookInfo: updateBookPlot(input: $input) {\n      id\n      plot\n    }\n  }\n": typeof types.UpdateBookPlotDocument,
    "\n  query GetMediaForBook($id: ID!) {\n    book: getOneBook(id: $id) {\n      id\n      title\n      media: additionalMedia {\n        video {\n          id\n          type\n          url\n        }\n        image {\n          id\n          url\n          type\n        }\n      }\n    }\n  }\n": typeof types.GetMediaForBookDocument,
    "\n  mutation AddAdditionalMedia($input: [AdditionalMediaInput!]!) {\n    bookInfo: addAdditionalMedia(input: $input) {\n      title\n      isAdditionalMediaExist\n    }\n  }\n": typeof types.AddAdditionalMediaDocument,
    "\n  fragment SearchAuthorFields on Author {\n    id\n    name\n    surname\n  }\n": typeof types.SearchAuthorFieldsFragmentDoc,
    "\n  fragment SearchBookFields on Book {\n    id\n    title\n  }\n": typeof types.SearchBookFieldsFragmentDoc,
    "\n  fragment SearchSeriesFields on Series {\n    id\n    title\n  }\n": typeof types.SearchSeriesFieldsFragmentDoc,
    "\n  query SearchInBooksAndAuthors($searchString: String!) {\n    search(searchString: $searchString) {\n      __typename\n      ... on Book {\n        ...SearchBookFields\n      }\n      ... on Author {\n        ...SearchAuthorFields\n      }\n    }\n  }\n": typeof types.SearchInBooksAndAuthorsDocument,
    "\n  query SearchInAuthors($searchString: String!) {\n    authors: searchInAuthors(searchString: $searchString) {\n      ...SearchAuthorFields\n    }\n  }\n": typeof types.SearchInAuthorsDocument,
    "\n  query SearchInSeries($searchString: String!) {\n    series: searchInSeries(searchString: $searchString) {\n      ...SearchSeriesFields\n    }\n  }\n": typeof types.SearchInSeriesDocument,
    "\n  query SearchInBooks($searchString: String!) {\n    books: searchInBooks(searchString: $searchString) {\n      ...SearchBookFields\n      author {\n        ...SearchAuthorFields\n      }\n    }\n  }\n": typeof types.SearchInBooksDocument,
    "\n  mutation CreateSerie($input: SerieInput!) {\n    serieInfo: createSerie(input: $input) {\n      title\n    }\n  }\n": typeof types.CreateSerieDocument,
    "\n  fragment TagFields on Tags {\n    id\n    tag\n  }\n": typeof types.TagFieldsFragmentDoc,
    "\n  query GetAllTags {\n    tags: getAllTags {\n      ...TagFields\n    }\n  }\n": typeof types.GetAllTagsDocument,
    "\n  mutation CreateLinkedTag($input: BookTagRelationsInput!) {\n    book: linkBookWithTag(input: $input) {\n      id\n      author {\n        ...BookAuthorFields\n      }\n      title\n      rating\n      series {\n        title\n        booksInSeries {\n          ...BookPreviewFields\n        }\n      }\n      description\n      readDate {\n        readEnd\n      }\n      tags {\n        ...TagFields\n      }\n      bookCover\n    }\n  }\n": typeof types.CreateLinkedTagDocument,
};
const documents: Documents = {
    "\n  query GetMostReadBooks {\n    books: getMostReadBooks {\n      bookTitle\n      count\n      author\n    }\n  }\n": types.GetMostReadBooksDocument,
    "\n  query GetMostReadAuthors {\n    authors: getMostReadAuthors {\n      name\n      surname\n      count\n    }\n  }\n": types.GetMostReadAuthorsDocument,
    "\n  query GetReadStatistic($label: String!, $year: Int) {\n    statistic: getReadStatistic(label: $label, year: $year) {\n      count\n      period\n    }\n  }\n": types.GetReadStatisticDocument,
    "\n  fragment AuthorCardFields on Author {\n    id\n    name\n    surname\n    portraitThumbnail\n  }\n": types.AuthorCardFieldsFragmentDoc,
    "\n  fragment AuthorBookPreviewFields on Book {\n    id\n    title\n    bookCoverThumbnail\n    rating\n  }\n": types.AuthorBookPreviewFieldsFragmentDoc,
    "\n  fragment AuthorSeriesFields on Series {\n    title\n    booksInSeries {\n      ...AuthorBookPreviewFields\n    }\n  }\n": types.AuthorSeriesFieldsFragmentDoc,
    "\n  query GetAllAuthors($page: Int, $limit: Int) {\n    getAllAuthors(page: $page, limit: $limit) {\n      authors {\n        ...AuthorCardFields\n      }\n      totalCount\n    }\n  }\n": types.GetAllAuthorsDocument,
    "\n  query GetOneAuthorById($id: ID!) {\n    author: getOneAuthor(id: $id) {\n      name\n      surname\n      portrait\n      series {\n        ...AuthorSeriesFields\n      }\n      booksWithoutSeries {\n        ...AuthorBookPreviewFields\n      }\n    }\n  }\n": types.GetOneAuthorByIdDocument,
    "\n  mutation CreateAuthor($input: AuthorInput!) {\n    authorInfo: createAuthor(input: $input) {\n      surname\n      name\n    }\n  }\n": types.CreateAuthorDocument,
    "\n  query GetAllAuthorsByBooksCount($page: Int, $limit: Int) {\n    getAllAuthorsByBooksCount(page: $page, limit: $limit) {\n      authors {\n        id\n        name\n        surname\n        portraitThumbnail\n        count\n      }\n      totalCount\n    }\n  }\n": types.GetAllAuthorsByBooksCountDocument,
    "\n  fragment BookPreviewFields on Book {\n    id\n    title\n    rating\n    bookCoverThumbnail\n  }\n": types.BookPreviewFieldsFragmentDoc,
    "\n  fragment BookAuthorFields on Author {\n    id\n    name\n    surname\n  }\n": types.BookAuthorFieldsFragmentDoc,
    "\n  query GetOneBookById($id: ID!) {\n    book: getOneBook(id: $id) {\n      id\n      author {\n        ...BookAuthorFields\n      }\n      title\n      rating\n      series {\n        title\n        booksInSeries {\n          ...BookPreviewFields\n        }\n      }\n      description\n      readDate {\n        readEnd\n      }\n      tags {\n        ...TagFields\n      }\n      bookCover\n      isAdditionalMediaExist\n      notes\n    }\n  }\n": types.GetOneBookByIdDocument,
    "\n  query GetOneBookPlot($bookID: ID!) {\n    book: getOneBookPlot(bookID: $bookID) {\n      id\n      plot\n    }\n  }\n": types.GetOneBookPlotDocument,
    "\n  query GetBooks($page: Int, $limit: Int, $filter: BookFilterInput, $sort: BookSortBy) {\n    getBooks(page: $page, limit: $limit, filter: $filter, sort: $sort) {\n      books {\n        ...BookPreviewFields\n        readDate {\n          readEnd\n        }\n        author {\n          name\n          surname\n        }\n      }\n      totalCount\n    }\n  }\n": types.GetBooksDocument,
    "\n  mutation CreateBook($input: BookInput!) {\n    bookInfo: addBook(input: $input) {\n      title\n      author {\n        name\n        surname\n      }\n    }\n  }\n": types.CreateBookDocument,
    "\n  mutation CreateReadDate($input: ReadDateInput!) {\n    bookInfo: addReadDate(input: $input) {\n      readEnd\n      books {\n        title\n      }\n    }\n  }\n": types.CreateReadDateDocument,
    "\n  mutation UpdateBookPlot($input: UpdateBookPlotInput!) {\n    bookInfo: updateBookPlot(input: $input) {\n      id\n      plot\n    }\n  }\n": types.UpdateBookPlotDocument,
    "\n  query GetMediaForBook($id: ID!) {\n    book: getOneBook(id: $id) {\n      id\n      title\n      media: additionalMedia {\n        video {\n          id\n          type\n          url\n        }\n        image {\n          id\n          url\n          type\n        }\n      }\n    }\n  }\n": types.GetMediaForBookDocument,
    "\n  mutation AddAdditionalMedia($input: [AdditionalMediaInput!]!) {\n    bookInfo: addAdditionalMedia(input: $input) {\n      title\n      isAdditionalMediaExist\n    }\n  }\n": types.AddAdditionalMediaDocument,
    "\n  fragment SearchAuthorFields on Author {\n    id\n    name\n    surname\n  }\n": types.SearchAuthorFieldsFragmentDoc,
    "\n  fragment SearchBookFields on Book {\n    id\n    title\n  }\n": types.SearchBookFieldsFragmentDoc,
    "\n  fragment SearchSeriesFields on Series {\n    id\n    title\n  }\n": types.SearchSeriesFieldsFragmentDoc,
    "\n  query SearchInBooksAndAuthors($searchString: String!) {\n    search(searchString: $searchString) {\n      __typename\n      ... on Book {\n        ...SearchBookFields\n      }\n      ... on Author {\n        ...SearchAuthorFields\n      }\n    }\n  }\n": types.SearchInBooksAndAuthorsDocument,
    "\n  query SearchInAuthors($searchString: String!) {\n    authors: searchInAuthors(searchString: $searchString) {\n      ...SearchAuthorFields\n    }\n  }\n": types.SearchInAuthorsDocument,
    "\n  query SearchInSeries($searchString: String!) {\n    series: searchInSeries(searchString: $searchString) {\n      ...SearchSeriesFields\n    }\n  }\n": types.SearchInSeriesDocument,
    "\n  query SearchInBooks($searchString: String!) {\n    books: searchInBooks(searchString: $searchString) {\n      ...SearchBookFields\n      author {\n        ...SearchAuthorFields\n      }\n    }\n  }\n": types.SearchInBooksDocument,
    "\n  mutation CreateSerie($input: SerieInput!) {\n    serieInfo: createSerie(input: $input) {\n      title\n    }\n  }\n": types.CreateSerieDocument,
    "\n  fragment TagFields on Tags {\n    id\n    tag\n  }\n": types.TagFieldsFragmentDoc,
    "\n  query GetAllTags {\n    tags: getAllTags {\n      ...TagFields\n    }\n  }\n": types.GetAllTagsDocument,
    "\n  mutation CreateLinkedTag($input: BookTagRelationsInput!) {\n    book: linkBookWithTag(input: $input) {\n      id\n      author {\n        ...BookAuthorFields\n      }\n      title\n      rating\n      series {\n        title\n        booksInSeries {\n          ...BookPreviewFields\n        }\n      }\n      description\n      readDate {\n        readEnd\n      }\n      tags {\n        ...TagFields\n      }\n      bookCover\n    }\n  }\n": types.CreateLinkedTagDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMostReadBooks {\n    books: getMostReadBooks {\n      bookTitle\n      count\n      author\n    }\n  }\n"): (typeof documents)["\n  query GetMostReadBooks {\n    books: getMostReadBooks {\n      bookTitle\n      count\n      author\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMostReadAuthors {\n    authors: getMostReadAuthors {\n      name\n      surname\n      count\n    }\n  }\n"): (typeof documents)["\n  query GetMostReadAuthors {\n    authors: getMostReadAuthors {\n      name\n      surname\n      count\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetReadStatistic($label: String!, $year: Int) {\n    statistic: getReadStatistic(label: $label, year: $year) {\n      count\n      period\n    }\n  }\n"): (typeof documents)["\n  query GetReadStatistic($label: String!, $year: Int) {\n    statistic: getReadStatistic(label: $label, year: $year) {\n      count\n      period\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment AuthorCardFields on Author {\n    id\n    name\n    surname\n    portraitThumbnail\n  }\n"): (typeof documents)["\n  fragment AuthorCardFields on Author {\n    id\n    name\n    surname\n    portraitThumbnail\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment AuthorBookPreviewFields on Book {\n    id\n    title\n    bookCoverThumbnail\n    rating\n  }\n"): (typeof documents)["\n  fragment AuthorBookPreviewFields on Book {\n    id\n    title\n    bookCoverThumbnail\n    rating\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment AuthorSeriesFields on Series {\n    title\n    booksInSeries {\n      ...AuthorBookPreviewFields\n    }\n  }\n"): (typeof documents)["\n  fragment AuthorSeriesFields on Series {\n    title\n    booksInSeries {\n      ...AuthorBookPreviewFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllAuthors($page: Int, $limit: Int) {\n    getAllAuthors(page: $page, limit: $limit) {\n      authors {\n        ...AuthorCardFields\n      }\n      totalCount\n    }\n  }\n"): (typeof documents)["\n  query GetAllAuthors($page: Int, $limit: Int) {\n    getAllAuthors(page: $page, limit: $limit) {\n      authors {\n        ...AuthorCardFields\n      }\n      totalCount\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetOneAuthorById($id: ID!) {\n    author: getOneAuthor(id: $id) {\n      name\n      surname\n      portrait\n      series {\n        ...AuthorSeriesFields\n      }\n      booksWithoutSeries {\n        ...AuthorBookPreviewFields\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetOneAuthorById($id: ID!) {\n    author: getOneAuthor(id: $id) {\n      name\n      surname\n      portrait\n      series {\n        ...AuthorSeriesFields\n      }\n      booksWithoutSeries {\n        ...AuthorBookPreviewFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateAuthor($input: AuthorInput!) {\n    authorInfo: createAuthor(input: $input) {\n      surname\n      name\n    }\n  }\n"): (typeof documents)["\n  mutation CreateAuthor($input: AuthorInput!) {\n    authorInfo: createAuthor(input: $input) {\n      surname\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllAuthorsByBooksCount($page: Int, $limit: Int) {\n    getAllAuthorsByBooksCount(page: $page, limit: $limit) {\n      authors {\n        id\n        name\n        surname\n        portraitThumbnail\n        count\n      }\n      totalCount\n    }\n  }\n"): (typeof documents)["\n  query GetAllAuthorsByBooksCount($page: Int, $limit: Int) {\n    getAllAuthorsByBooksCount(page: $page, limit: $limit) {\n      authors {\n        id\n        name\n        surname\n        portraitThumbnail\n        count\n      }\n      totalCount\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment BookPreviewFields on Book {\n    id\n    title\n    rating\n    bookCoverThumbnail\n  }\n"): (typeof documents)["\n  fragment BookPreviewFields on Book {\n    id\n    title\n    rating\n    bookCoverThumbnail\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment BookAuthorFields on Author {\n    id\n    name\n    surname\n  }\n"): (typeof documents)["\n  fragment BookAuthorFields on Author {\n    id\n    name\n    surname\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetOneBookById($id: ID!) {\n    book: getOneBook(id: $id) {\n      id\n      author {\n        ...BookAuthorFields\n      }\n      title\n      rating\n      series {\n        title\n        booksInSeries {\n          ...BookPreviewFields\n        }\n      }\n      description\n      readDate {\n        readEnd\n      }\n      tags {\n        ...TagFields\n      }\n      bookCover\n      isAdditionalMediaExist\n      notes\n    }\n  }\n"): (typeof documents)["\n  query GetOneBookById($id: ID!) {\n    book: getOneBook(id: $id) {\n      id\n      author {\n        ...BookAuthorFields\n      }\n      title\n      rating\n      series {\n        title\n        booksInSeries {\n          ...BookPreviewFields\n        }\n      }\n      description\n      readDate {\n        readEnd\n      }\n      tags {\n        ...TagFields\n      }\n      bookCover\n      isAdditionalMediaExist\n      notes\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetOneBookPlot($bookID: ID!) {\n    book: getOneBookPlot(bookID: $bookID) {\n      id\n      plot\n    }\n  }\n"): (typeof documents)["\n  query GetOneBookPlot($bookID: ID!) {\n    book: getOneBookPlot(bookID: $bookID) {\n      id\n      plot\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetBooks($page: Int, $limit: Int, $filter: BookFilterInput, $sort: BookSortBy) {\n    getBooks(page: $page, limit: $limit, filter: $filter, sort: $sort) {\n      books {\n        ...BookPreviewFields\n        readDate {\n          readEnd\n        }\n        author {\n          name\n          surname\n        }\n      }\n      totalCount\n    }\n  }\n"): (typeof documents)["\n  query GetBooks($page: Int, $limit: Int, $filter: BookFilterInput, $sort: BookSortBy) {\n    getBooks(page: $page, limit: $limit, filter: $filter, sort: $sort) {\n      books {\n        ...BookPreviewFields\n        readDate {\n          readEnd\n        }\n        author {\n          name\n          surname\n        }\n      }\n      totalCount\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateBook($input: BookInput!) {\n    bookInfo: addBook(input: $input) {\n      title\n      author {\n        name\n        surname\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateBook($input: BookInput!) {\n    bookInfo: addBook(input: $input) {\n      title\n      author {\n        name\n        surname\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateReadDate($input: ReadDateInput!) {\n    bookInfo: addReadDate(input: $input) {\n      readEnd\n      books {\n        title\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateReadDate($input: ReadDateInput!) {\n    bookInfo: addReadDate(input: $input) {\n      readEnd\n      books {\n        title\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateBookPlot($input: UpdateBookPlotInput!) {\n    bookInfo: updateBookPlot(input: $input) {\n      id\n      plot\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateBookPlot($input: UpdateBookPlotInput!) {\n    bookInfo: updateBookPlot(input: $input) {\n      id\n      plot\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMediaForBook($id: ID!) {\n    book: getOneBook(id: $id) {\n      id\n      title\n      media: additionalMedia {\n        video {\n          id\n          type\n          url\n        }\n        image {\n          id\n          url\n          type\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetMediaForBook($id: ID!) {\n    book: getOneBook(id: $id) {\n      id\n      title\n      media: additionalMedia {\n        video {\n          id\n          type\n          url\n        }\n        image {\n          id\n          url\n          type\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AddAdditionalMedia($input: [AdditionalMediaInput!]!) {\n    bookInfo: addAdditionalMedia(input: $input) {\n      title\n      isAdditionalMediaExist\n    }\n  }\n"): (typeof documents)["\n  mutation AddAdditionalMedia($input: [AdditionalMediaInput!]!) {\n    bookInfo: addAdditionalMedia(input: $input) {\n      title\n      isAdditionalMediaExist\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment SearchAuthorFields on Author {\n    id\n    name\n    surname\n  }\n"): (typeof documents)["\n  fragment SearchAuthorFields on Author {\n    id\n    name\n    surname\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment SearchBookFields on Book {\n    id\n    title\n  }\n"): (typeof documents)["\n  fragment SearchBookFields on Book {\n    id\n    title\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment SearchSeriesFields on Series {\n    id\n    title\n  }\n"): (typeof documents)["\n  fragment SearchSeriesFields on Series {\n    id\n    title\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchInBooksAndAuthors($searchString: String!) {\n    search(searchString: $searchString) {\n      __typename\n      ... on Book {\n        ...SearchBookFields\n      }\n      ... on Author {\n        ...SearchAuthorFields\n      }\n    }\n  }\n"): (typeof documents)["\n  query SearchInBooksAndAuthors($searchString: String!) {\n    search(searchString: $searchString) {\n      __typename\n      ... on Book {\n        ...SearchBookFields\n      }\n      ... on Author {\n        ...SearchAuthorFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchInAuthors($searchString: String!) {\n    authors: searchInAuthors(searchString: $searchString) {\n      ...SearchAuthorFields\n    }\n  }\n"): (typeof documents)["\n  query SearchInAuthors($searchString: String!) {\n    authors: searchInAuthors(searchString: $searchString) {\n      ...SearchAuthorFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchInSeries($searchString: String!) {\n    series: searchInSeries(searchString: $searchString) {\n      ...SearchSeriesFields\n    }\n  }\n"): (typeof documents)["\n  query SearchInSeries($searchString: String!) {\n    series: searchInSeries(searchString: $searchString) {\n      ...SearchSeriesFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchInBooks($searchString: String!) {\n    books: searchInBooks(searchString: $searchString) {\n      ...SearchBookFields\n      author {\n        ...SearchAuthorFields\n      }\n    }\n  }\n"): (typeof documents)["\n  query SearchInBooks($searchString: String!) {\n    books: searchInBooks(searchString: $searchString) {\n      ...SearchBookFields\n      author {\n        ...SearchAuthorFields\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateSerie($input: SerieInput!) {\n    serieInfo: createSerie(input: $input) {\n      title\n    }\n  }\n"): (typeof documents)["\n  mutation CreateSerie($input: SerieInput!) {\n    serieInfo: createSerie(input: $input) {\n      title\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment TagFields on Tags {\n    id\n    tag\n  }\n"): (typeof documents)["\n  fragment TagFields on Tags {\n    id\n    tag\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAllTags {\n    tags: getAllTags {\n      ...TagFields\n    }\n  }\n"): (typeof documents)["\n  query GetAllTags {\n    tags: getAllTags {\n      ...TagFields\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateLinkedTag($input: BookTagRelationsInput!) {\n    book: linkBookWithTag(input: $input) {\n      id\n      author {\n        ...BookAuthorFields\n      }\n      title\n      rating\n      series {\n        title\n        booksInSeries {\n          ...BookPreviewFields\n        }\n      }\n      description\n      readDate {\n        readEnd\n      }\n      tags {\n        ...TagFields\n      }\n      bookCover\n    }\n  }\n"): (typeof documents)["\n  mutation CreateLinkedTag($input: BookTagRelationsInput!) {\n    book: linkBookWithTag(input: $input) {\n      id\n      author {\n        ...BookAuthorFields\n      }\n      title\n      rating\n      series {\n        title\n        booksInSeries {\n          ...BookPreviewFields\n        }\n      }\n      description\n      readDate {\n        readEnd\n      }\n      tags {\n        ...TagFields\n      }\n      bookCover\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;