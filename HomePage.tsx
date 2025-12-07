import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePosts } from '../context/PostContext'
import { useSeo } from '../hooks/useSeo'
import { PostCard } from '../components/PostCard'

const HomePage: React.FC = () => {
  const { posts, deletePost } = usePosts()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)

  useSeo({
    title: 'Головна – Блог-платформа з Markdown та SEO',
    description: 'Список публікацій, фільтрація за тегами та пошук по назві/опису.',
  })

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    posts.forEach(p => p.tags.forEach(t => tags.add(t)))
    return Array.from(tags).sort()
  }, [posts])

  const filteredPosts = useMemo(
    () =>
      posts.filter(p => {
        const q = query.trim().toLowerCase()
        const matchesQuery =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some(tag => tag.toLowerCase().includes(q))

        const matchesTag = !activeTag || p.tags.includes(activeTag)

        return matchesQuery && matchesTag
      }),
    [posts, query, activeTag],
  )

  return (
    <main className="app-main">
      <section className="content-column">
        <div className="panel">
          <div className="panel-header">
            <div>
              <div className="panel-title">Публікації</div>
              <div className="panel-subtitle">
                Тут відображаються всі статті, створені в рамках навчальної блог-платформи.
              </div>
            </div>
            <div className="pill">
              <div className="pill-dot" />
              <span>{posts.length === 0 ? 'Поки що без публікацій' : `${posts.length} матеріал(и)`}</span>
            </div>
          </div>

          <div className="search-row">
            <input
              className="search-input"
              placeholder="Пошук за назвою, описом або тегами…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>

          {allTags.length > 0 && (
            <div className="tag-cloud">
              <button
                type="button"
                className={activeTag === null ? 'tag-pill tag-pill-active' : 'tag-pill'}
                onClick={() => setActiveTag(null)}
              >
                Усі теги
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  type="button"
                  className={activeTag === tag ? 'tag-pill tag-pill-active' : 'tag-pill'}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {filteredPosts.length === 0 ? (
            <div className="empty-state">
              <strong>Немає публікацій за вказаними критеріями.</strong>
              <br />
              Спробуйте змінити запит пошуку або створити першу статтю через кнопку «Нова публікація».
            </div>
          ) : (
            <div className="posts-grid">
              {filteredPosts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  onOpen={() => navigate(`/post/${post.id}`)}
                  onEdit={() => navigate(`/post/${post.id}/edit`)}
                  onDelete={() => deletePost(post.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <aside className="content-column">
        <div className="panel">
          <div className="panel-header">
            <div>
              <div className="panel-title">Порада щодо вмісту</div>
              <div className="panel-subtitle">
                Для кращого SEO кожна публікація має мати зрозумілий заголовок, короткий опис і 3–7 тегів.
              </div>
            </div>
          </div>
          <ul className="markdown-preview" style={{ maxHeight: 260, fontSize: 13 }}>
            <li>Використовуйте осмислені заголовки (H1–H3) замість простого виділення тексту.</li>
            <li>Не забувайте про ключові слова в перших абзацах статті.</li>
            <li>Розбивайте текст на невеликі блоки, використовуйте списки та підзаголовки.</li>
            <li>Заповнюйте короткий опис — його можуть показувати у результатах пошуку.</li>
          </ul>
        </div>
      </aside>
    </main>
  )
}

export default HomePage
