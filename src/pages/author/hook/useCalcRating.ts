import { useMemo } from 'react'
import type { GetOneAuthorByIdQuery } from '__graphql/__generated__/graphql'

export const useCalcRating = (data: GetOneAuthorByIdQuery | undefined) => {
  const author = data?.author

  return useMemo(() => {
    if (!author) {
      return {
        booksQuant: 0,
        booksAverageRating: 0,
      }
    }

    const seriesBooks = (author.series ?? []).flatMap((s) => s.booksInSeries ?? [])
    const booksWithoutSeries = author.booksWithoutSeries ?? []

    const seriesTotalRating = seriesBooks.reduce((sum, book) => sum + (book.rating || 0), 0)
    const withoutSeriesTotalRating = booksWithoutSeries.reduce(
      (sum, book) => sum + (book.rating || 0),
      0,
    )

    const booksQuant = seriesBooks.length + booksWithoutSeries.length
    const booksAverageRating =
      booksQuant === 0
        ? 0
        : Math.ceil(((seriesTotalRating + withoutSeriesTotalRating) / booksQuant) * 100) / 100

    return {
      booksQuant,
      booksAverageRating,
    }
  }, [author])
}
