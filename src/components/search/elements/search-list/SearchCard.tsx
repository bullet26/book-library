import s from './SearchCard.module.scss'

interface SearchCardProps {
  title: string
  id?: string
  parent?: string
  badge?: string
  onClick?: (id: string, parent: string) => void
}

export const SearchCard = (props: SearchCardProps) => {
  const { title, onClick, parent = '', id = '', badge } = props
  const isEmpty = !id

  const handleClick = () => {
    if (!isEmpty && onClick) {
      onClick?.(id, parent || title)
    }
  }

  return (
    <div className={`${s.card} ${isEmpty ? s.emptyCard : ''}`} onClick={handleClick}>
      <span className={s.title} title={title}>
        {title}
      </span>
      {!isEmpty && badge && <span className={s.badge}>{badge}</span>}
    </div>
  )
}
