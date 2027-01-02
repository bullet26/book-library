import { type CSSProperties } from 'react'
import { Spin } from 'antd'
import { SearchCard } from './SearchCard'
import { checkTypesTitle, checkTypesRoute, type SearchResultItem, SearchCardType } from './utils'
import s from './SearchCard.module.scss'

interface SearchListProps {
  data: SearchResultItem[]
  loading?: boolean
  onClick: (id: string, parent: string) => void
  handleClickOutside: () => void
  style?: CSSProperties
}

const MAX_SEARCH_ITEMS = 14

export const SearchList = (props: SearchListProps) => {
  const { data = [], loading = false, onClick, handleClickOutside, style } = props

  return (
    <div className={s.searchListMask} onClick={handleClickOutside}>
      <div className={s.searchListWrapper} style={style} onClick={(e) => e.stopPropagation()}>
        {loading ? (
          <div className={s.loaderWrap}>
            <Spin size="small" />
          </div>
        ) : data.length ? (
          data.slice(0, MAX_SEARCH_ITEMS).map((item) => {
            const parent = checkTypesRoute(item)
            return (
              <SearchCard
                key={`${parent}-${item.id}`}
                id={item.id}
                title={checkTypesTitle(item)}
                badge={parent === SearchCardType.BOOK ? 'Book' : 'Author'}
                onClick={onClick}
                parent={parent}
              />
            )
          })
        ) : (
          <SearchCard title="Couldn't find anything" />
        )}
      </div>
    </div>
  )
}
