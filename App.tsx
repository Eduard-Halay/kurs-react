import React from 'react'
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CreatePostPage from './pages/CreatePostPage'
import PostPage from './pages/PostPage'
import EditPostPage from './pages/EditPostPage'

const App: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-logo">B</div>
          <div>
            <div className="brand-text-title">Блог-платформа</div>
            <div className="brand-text-subtitle">Markdown &amp; SEO · навчальний проєкт</div>
          </div>
        </div>
        <div className="nav-actions">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'nav-link nav-link-active' : 'nav-link')}
          >
            <span>Огляд</span>
            Головна
          </NavLink>
          <button
            type="button"
            className="primary-button"
            onClick={() => navigate('/create')}
          >
            <span className="primary-button-icon">＋</span>
            Нова публікація
          </button>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePostPage />} />
        <Route path="/post/:id" element={<PostPage />} />
        <Route path="/post/:id/edit" element={<EditPostPage />} />
      </Routes>
    </div>
  )
}

export default App
