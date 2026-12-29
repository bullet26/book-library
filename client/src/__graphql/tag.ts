import { graphql } from './__generated__'

export const TAG_FIELDS = graphql(`
  fragment TagFields on Tags {
    id
    tag
  }
`)

export const ALL_TAGS = graphql(`
  query GetAllTags {
    tags: getAllTags {
      ...TagFields
    }
  }
`)

export const CREATE_LINK_TAG_WITH_BOOK = graphql(`
  mutation CreateLinkedTag($input: BookTagRelationsInput!) {
    book: linkBookWithTag(input: $input) {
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
    }
  }
`)
