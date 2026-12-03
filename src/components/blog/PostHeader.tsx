import type { Author } from '../../models/Author'
import DateTag from '../DateTag'
import Avatar from '../Avatar'
import HeroImage from './HeroImage'
import PostTitle from './PostTitle'
import styles from './PostHeader.module.scss'

interface PostHeaderProps {
  title: string
  heroImageUrl: string
  heroImageCreditUrl?: string
  heroVideoUrl?: string
  date: string
  author: Author
  excerpt: string
}

const PostHeader = ({
  title,
  heroImageUrl,
  heroImageCreditUrl = '',
  heroVideoUrl = '',
  date,
  author,
  excerpt,
}: PostHeaderProps) => {
  return (
    <div className={styles.postHeader}>
      <PostTitle>{title}</PostTitle>
      <div className={styles.authorAndDate}>
        <Avatar username={author.id} pictureUrl={author.pictureUrl} />
        <DateTag dateIsoString={date} includeDay />
      </div>
      {excerpt && <p className={styles.excerpt}>{excerpt}</p>}
      {heroVideoUrl ? (
        <video muted playsInline controls className={styles.heroVideo}>
          <source src={heroVideoUrl} type="video/mp4" />
        </video>
      ) : (
        <HeroImage
          title={title}
          imageUrl={heroImageUrl}
          imageCreditUrl={heroImageCreditUrl}
          className={styles.picture}
        />
      )}
    </div>
  )
}

export default PostHeader
