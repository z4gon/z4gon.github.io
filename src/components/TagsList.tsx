import Tag from './Tag'
import styles from './TagsList.module.scss'

interface TagsListProps {
  tags: string[]
}

const TagsList = ({ tags }: TagsListProps) => {
  return (
    <div className={styles.tags}>
      {tags.map((tag) => (
        <Tag key={tag}>{tag}</Tag>
      ))}
    </div>
  )
}

export default TagsList
