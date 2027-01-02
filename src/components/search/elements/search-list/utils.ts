import type {
  SearchAuthorFieldsFragment,
  SearchBookFieldsFragment,
  SearchSeriesFieldsFragment,
} from '__graphql/__generated__/graphql'

export type SearchResultItem =
  | ({ __typename: 'Author' } & SearchAuthorFieldsFragment)
  | ({ __typename: 'Book' } & SearchBookFieldsFragment)

export type AuthorSearchResult = Extract<SearchResultItem, { __typename: 'Author' }>
export type BookSearchResult = Extract<SearchResultItem, { __typename: 'Book' }>
export type SeriesSearchResult = SearchSeriesFieldsFragment & { __typename: 'Series' }

export type BookWithAuthor = SearchBookFieldsFragment & {
  author?: SearchAuthorFieldsFragment | null
}

export enum SearchCardType {
  AUTHOR = 'authors',
  BOOK = 'books',
  SERIES = 'series',
}

export type SearchCardItem =
  SearchAuthorFieldsFragment | SearchSeriesFieldsFragment | BookWithAuthor

type SearchQueryData = {
  authors?: SearchAuthorFieldsFragment[]
  series?: SearchSeriesFieldsFragment[]
  books?: SearchBookFieldsFragment[]
}

const isAuthorResult = (item: SearchResultItem): item is AuthorSearchResult => {
  return item.__typename === 'Author'
}

const isBookResult = (item: SearchResultItem): item is BookSearchResult => {
  return item.__typename === 'Book'
}

export const checkTypesTitle = (item: SearchResultItem) => {
  if (isAuthorResult(item)) {
    return `${item.name} ${item.surname}`
  }
  if (isBookResult(item)) {
    return item.title
  }
  return ''
}

export const checkTypesFormTitle = (item: SearchCardItem) => {
  if ('name' in item) {
    return `${item.name} ${item.surname || ''}`.trim()
  }

  if ('title' in item && 'author' in item && item.author) {
    return `${item.title} — ${item.author.name} ${item.author.surname || ''}`.trim()
  }

  if ('title' in item) {
    return item.title
  }

  return ''
}

export const checkTypesRoute = (item: SearchResultItem) => {
  if (isAuthorResult(item)) {
    return SearchCardType.AUTHOR
  }
  if (isBookResult(item)) {
    return SearchCardType.BOOK
  }
  return ''
}

export const getListData = <T extends SearchQueryData>(
  data: T | null | undefined,
): SearchCardItem[] => {
  if (!data) return []

  if ('authors' in data && data.authors) return data.authors
  if ('series' in data && data.series) return data.series
  if ('books' in data && data.books) return data.books

  return []
}
