import { type CSSProperties } from 'react'
import { Spin } from 'antd'
import { SearchCard } from './SearchCard'
import { checkTypesFormTitle, type SearchCardItem } from './utils'
import s from './SearchCard.module.scss'

interface SearchListFormProps {
  data: SearchCardItem[]
  loading?: boolean
  style?: CSSProperties
  onClick: (id: string, value: string) => void
}

const MAX_SEARCH_ITEMS = 6

export const SearchListForm = (props: SearchListFormProps) => {
  const { data = [], loading = false, onClick, style } = props

  return (
    <div className={s.formCardList} style={style}>
      {loading ? (
        <div className={s.loaderWrap}>
          <Spin size="small" />
        </div>
      ) : data.length ? (
        data
          .slice(0, MAX_SEARCH_ITEMS)
          .map((item) => (
            <SearchCard
              key={item.id}
              id={item.id}
              title={checkTypesFormTitle(item)}
              onClick={onClick}
            />
          ))
      ) : (
        <SearchCard title="Couldn't find anything" />
      )}
    </div>
  )
}
