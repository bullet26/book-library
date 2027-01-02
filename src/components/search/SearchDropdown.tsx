import { type CSSProperties, useEffect, useState } from 'react'
import { useLazyQuery } from '@apollo/client/react'
import { SEARCH_IN_AUTHORS, SEARCH_IN_SERIES, SEARCH_IN_BOOKS } from '__graphql'
import { useDebounce } from 'hooks'
import { Error } from 'UI'
import { SearchInputForm, SearchListForm } from 'components/search/elements'
import { getListData, SearchCardType } from './elements/search-list/utils'
import s from './Search.module.scss'

export interface SearchDropdownProps {
  style?: CSSProperties
  name: SearchCardType
  value?: string
  onChange: (v: string) => void
  status?: 'error'
}

const SEARCH_CONFIG = {
  [SearchCardType.AUTHOR]: {
    query: SEARCH_IN_AUTHORS,
    placeholder: 'Author',
  },
  [SearchCardType.SERIES]: {
    query: SEARCH_IN_SERIES,
    placeholder: 'Book series',
  },
  [SearchCardType.BOOK]: {
    query: SEARCH_IN_BOOKS,
    placeholder: 'Book title',
  },
}

export const SearchDropdown = (props: SearchDropdownProps) => {
  const { style, name, value, onChange, status } = props
  const config = SEARCH_CONFIG[name]

  const [makeSearch, { error, loading, data }] = useLazyQuery(config.query)

  const [inputValue, setInputValue] = useState('')
  const [allowSearch, setAllowSearchStatus] = useState(false)
  const [showSearchList, setShowSearchListStatus] = useState(false)

  const debouncedValue = useDebounce(inputValue, 500)

  const handleSearch = (searchString: string) => {
    makeSearch({ variables: { searchString: searchString.trim() } })
    setShowSearchListStatus(true)
  }

  useEffect(() => {
    if (debouncedValue && allowSearch) {
      handleSearch(inputValue)
    } else if (!debouncedValue) {
      setShowSearchListStatus(false)
    }
  }, [debouncedValue])

  useEffect(() => {
    if (!value) {
      setInputValue('')
      setAllowSearchStatus(false)
      setShowSearchListStatus(false)
    }
  }, [value])

  const handleInputChange = (value: string) => {
    setInputValue(value)
    setAllowSearchStatus(true)
  }

  const handleSearchResultClick = (id: string, value: string) => {
    onChange(id)

    setShowSearchListStatus(false)
    setAllowSearchStatus(false)
    setInputValue(value)
  }

  const showSearchLisStatus = showSearchList && (loading || !!data)

  if (error) return <Error message={error?.message} />

  return (
    <>
      <div className={s.searchFormInputWrapper} style={style}>
        <div>
          <SearchInputForm
            placeholder={config.placeholder}
            inputValue={inputValue}
            handleChange={handleInputChange}
            loading={loading}
            style={{ ...(status === 'error' && { border: '1px solid red' }) }}
          />
        </div>

        {showSearchLisStatus && (
          <SearchListForm
            data={getListData(data)}
            onClick={handleSearchResultClick}
            loading={loading}
          />
        )}
      </div>
    </>
  )
}
