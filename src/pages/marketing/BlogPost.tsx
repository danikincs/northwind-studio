import { Link, useParams } from 'react-router-dom'
import { Avatar, Badge, Button, EmptyState } from '../../components/ui'
import { postBySlug } from '../../data/posts'
import { date } from '../../lib/format'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/site/Marketing.css'

export function BlogPost() {
  const { slug = '' } = useParams()
  const post = postBySlug(slug)
  useDocumentTitle(post?.title ?? 'Post not found')
  if (!post) {
    return (
      <div className="container">
        <EmptyState title="We could not find that post" body="It may have moved, or the link is wrong." action={<Button to="/blog">Back to the blog</Button>} />
      </div>
    )
  }
  return (
    <article className="container container--narrow article">
      <Link to="/blog" className="muted">
        ← All posts
      </Link>
      <h1>{post.title}</h1>
      <div className="post-meta">
        <Avatar name={post.author} size="sm" />
        <span>{post.author}</span>
        <span>·</span>
        <span>{date(post.date)}</span>
        <span>·</span>
        <span>{post.readMinutes} min read</span>
        <Badge tone="brand">{post.category}</Badge>
      </div>
      <div className="article__body">
        {post.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  )
}
