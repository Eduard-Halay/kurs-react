import React from 'react'
import { Post } from '../types/Post'

interface PostCardProps {
  post: Post
  onOpen: () => void
  onEdit: () => void
  onDelete: () => void
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export const PostCard: React.FC<PostCardProps> = ({ post, onOpen, onEdit, onDelete }) => {
  return (
    <article className="post-card" onClick={onOpen}>
      <div className="post-card-header">
        <div>
          <h3 className="post-card-title">{post.title}</h3>
        </div>
        <div className="post-card-date">{formatDate(post.createdAt)}</div>
      </div>
      <p className="post-card-description">
        {post.description.length > 140 ? post.description.slice(0, 140) + '…' : post.description}
      </p>
      {post.tags.length > 0 && (
        <div className="post-card-tags">
          {post.tags.map(tag => (
            <span key={tag} className="post-card-tag">
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="post-card-actions" onClick={e => e.stopPropagation()}>
        <button className="link-button" type="button" onClick={onOpen}>
          Читати
        </button>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="ghost-button" type="button" onClick={onEdit}>
            Редагувати
          </button>
          <button
            className="danger-button"
            type="button"
            onClick={() => {
              if (window.confirm('Видалити цю публікацію?')) onDelete()
            }}
          >
            Видалити
          </button>
        </div>
      </div>
    </article>
  )
}
