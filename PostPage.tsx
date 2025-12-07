import React from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { usePosts } from '../context/PostContext'
import { useSeo } from '../hooks/useSeo'

function formatDateLong(dateStr: string) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const PostPage: React.FC = () => {
  const { id } = useParams()
  const { posts } = usePosts()
  const navigate = useNavigate()

  const post = posts.find(p => p.id === id)

  useSeo({
    title: post ? `${post.title} – Блог-платформа` : 'Публікацію не знайдено – Блог-платформа',
    description: post?.description ?? 'Сторінка перегляду окремої публікації.',
  })

  if (!post) {
    return (
      <main className="app-main">
        <section className="content-column">
          <div className="panel">
            <div className="panel-title">Публікацію не знайдено</div>
            <p className="panel-subtitle">
              Можливо, статтю було видалено або вона ще не збережена. Поверніться на головну сторінку.
            </p>
            <div className="page-actions">
              <button type="button" className="back-link" onClick={() => navigate('/')}>
                <span className="back-link-arrow">←</span>
                На головну
              </button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="app-main">
      <section className="content-column">
        <article className="panel">
          <div className="panel-header">
            <div>
              <h1 className="panel-title">{post.title}</h1>
              <p className="panel-subtitle">{post.description}</p>
            </div>
            <span className="badge">Стаття</span>
          </div>

          <div className="post-meta">
            <span>Створено: {formatDateLong(post.createdAt)}</span>
            <span className="post-meta-dot" />
            <span>Оновлено: {formatDateLong(post.updatedAt)}</span>
          </div>

          {post.tags.length > 0 && (
            <div className="post-card-tags" style={{ marginBottom: 14 }}>
              {post.tags.map(tag => (
                <span key={tag} className="post-card-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="markdown-preview" style={{ maxHeight: 'none' }}>
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          <div className="page-actions">
            <button type="button" className="back-link" onClick={() => navigate(-1)}>
              <span className="back-link-arrow">←</span>
              Назад
            </button>
            <Link className="primary-button" to={`/post/${post.id}/edit`}>
              <span className="primary-button-icon">✎</span>
              Редагувати статтю
            </Link>
          </div>
        </article>
      </section>

      <aside className="content-column">
        <div className="panel">
          <div className="panel-header">
            <div>
              <div className="panel-title">Поради щодо SEO</div>
              <div className="panel-subtitle">
                Кілька базових правил, які можна описати у курсовій роботі як частину оптимізації.
              </div>
            </div>
          </div>
          <ul className="markdown-preview" style={{ maxHeight: 260, fontSize: 13 }}>
            <li>
              Використовуйте унікальний заголовок для кожної статті. Він має коротко передавати основний зміст.
            </li>
            <li>Додавайте ключові слова до заголовка та перших абзаців, але не зловживайте ними.</li>
            <li>Створюйте структурований контент: заголовки, підзаголовки, списки, цитати.</li>
            <li>Слідкуйте за довжиною та змістовністю метаопису — він формує перше враження в пошуку.</li>
          </ul>
        </div>
      </aside>
    </main>
  )
}

export default PostPage
