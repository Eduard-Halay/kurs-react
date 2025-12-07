import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePosts } from '../context/PostContext'
import { useSeo } from '../hooks/useSeo'
import { MarkdownPreview } from '../components/MarkdownPreview'

const EditPostPage: React.FC = () => {
  const { id } = useParams()
  const { posts, updatePost } = usePosts()
  const navigate = useNavigate()

  const post = posts.find(p => p.id === id)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tagsInput, setTagsInput] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    if (post) {
      setTitle(post.title)
      setDescription(post.description)
      setContent(post.content)
      setTagsInput(post.tags.join(', '))
    }
  }, [post])

  useSeo({
    title: post ? `Редагування – ${post.title}` : 'Редагування публікації – Блог-платформа',
    description: 'Сторінка редагування вже створеної статті.',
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

  function handleSave() {
    const trimmedTitle = title.trim()
    const trimmedDescription = description.trim()
    const trimmedContent = content.trim()

    if (!trimmedTitle || !trimmedDescription || !trimmedContent) {
      alert('Будь ласка, заповніть заголовок, короткий опис та основний вміст.')
      return
    }

    const tags = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean)

    updatePost(post.id, {
      title: trimmedTitle,
      description: trimmedDescription,
      content: trimmedContent,
      tags,
    })

    navigate(`/post/${post.id}`)
  }

  return (
    <main className="app-main">
      <section className="content-column">
        <div className="panel">
          <div className="panel-header">
            <div>
              <div className="panel-title">Редагування публікації</div>
              <div className="panel-subtitle">Ви можете оновити текст, опис, теги та вміст статті.</div>
            </div>
            <span className="badge badge-accent">Редагування</span>
          </div>

          <form
            className="form"
            onSubmit={e => {
              e.preventDefault()
              handleSave()
            }}
          >
            <div className="form-row">
              <label className="form-label">Заголовок статті</label>
              <input
                className="form-input"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
            </div>

            <div className="form-row">
              <label className="form-label">Короткий опис</label>
              <textarea
                className="form-textarea"
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </div>

            <div className="form-row">
              <label className="form-label">Теги</label>
              <input
                className="form-input"
                value={tagsInput}
                onChange={e => setTagsInput(e.target.value)}
              />
            </div>

            <div className="form-row">
              <label className="form-label">Основний вміст (Markdown)</label>
              <textarea
                className="form-textarea"
                value={content}
                onChange={e => setContent(e.target.value)}
              />
            </div>

            <div className="page-actions">
              <button type="button" className="back-link" onClick={() => navigate(-1)}>
                <span className="back-link-arrow">←</span>
                Назад
              </button>
              <button type="submit" className="primary-button">
                <span className="primary-button-icon">✔</span>
                Зберегти зміни
              </button>
            </div>
          </form>
        </div>
      </section>

      <aside className="content-column">
        <div className="panel">
          <div className="panel-header">
            <div>
              <div className="panel-title">Попередній перегляд</div>
              <div className="panel-subtitle">Перевірте, як виглядає оновлена стаття.</div>
            </div>
          </div>
          <MarkdownPreview value={content} />
        </div>
      </aside>
    </main>
  )
}

export default EditPostPage
