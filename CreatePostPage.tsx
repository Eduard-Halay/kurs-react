import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePosts } from '../context/PostContext'
import { useSeo } from '../hooks/useSeo'
import { MarkdownPreview } from '../components/MarkdownPreview'

const CreatePostPage: React.FC = () => {
  const { addPost } = usePosts()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tagsInput, setTagsInput] = useState('')
  const [content, setContent] = useState('')

  useSeo({
    title: 'Нова публікація – Блог-платформа',
    description: 'Сторінка створення нової статті з підтримкою Markdown та SEO-полів.',
  })

  function handleSave() {
    const trimmedTitle = title.trim()
    const trimmedDescription = description.trim()
    const trimmedContent = content.trim()

    if (!trimmedTitle || !trimmedDescription || !trimmedContent) {
      alert('Будь ласка, заповніть щонайменше заголовок, короткий опис та основний вміст.')
      return
    }

    const tags = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean)

    addPost({
      title: trimmedTitle,
      description: trimmedDescription,
      content: trimmedContent,
      tags,
    })

    navigate('/')
  }

  return (
    <main className="app-main">
      <section className="content-column">
        <div className="panel">
          <div className="panel-header">
            <div>
              <div className="panel-title">Нова публікація</div>
              <div className="panel-subtitle">
                Заповніть поля статті. Опис і теги використовуються для покращення читабельності та SEO.
              </div>
            </div>
            <span className="badge badge-accent">Створення</span>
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
                placeholder="Наприклад: Як працює markdown у веб-блогах"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
              <div className="helper-text">Короткий, але змістовний заголовок (H1).</div>
            </div>

            <div className="form-row">
              <label className="form-label">Короткий опис (meta description)</label>
              <textarea
                className="form-textarea"
                placeholder="1–3 речення, які описують головну ідею статті. Цей текст може потрапити у фрагмент пошукової видачі."
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
              <div className="helper-text">Оптимальна довжина: 140–220 символів.</div>
            </div>

            <div className="form-row">
              <label className="form-label">Теги</label>
              <input
                className="form-input"
                placeholder="markdown, seo, веб-розробка"
                value={tagsInput}
                onChange={e => setTagsInput(e.target.value)}
              />
              <div className="helper-text">Вводьте через кому 3–7 ключових тегів.</div>
            </div>

            <div className="form-row">
              <label className="form-label">Основний вміст (Markdown)</label>
              <textarea
                className="form-textarea"
                placeholder={'Використовуйте заголовки (#, ##), списки (-, 1.), **жирний текст**, `код` тощо.'}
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
                Опублікувати статтю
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
              <div className="panel-subtitle">Так читачі бачитимуть вашу публікацію.</div>
            </div>
          </div>
          <MarkdownPreview value={content || '# Попередній заголовок\n\nПочніть вводити текст, щоб побачити реальний попередній перегляд.'} />
        </div>
      </aside>
    </main>
  )
}

export default CreatePostPage
