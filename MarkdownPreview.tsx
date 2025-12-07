import React from 'react'
import ReactMarkdown from 'react-markdown'

interface MarkdownPreviewProps {
  value: string
}

export const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ value }) => {
  if (!value.trim()) {
    return <div className="markdown-preview markdown-preview-empty">Попередній перегляд статті з'явиться тут, щойно ви почнете вводити текст у форматі Markdown.</div>
  }

  return (
    <div className="markdown-preview">
      <ReactMarkdown>{value}</ReactMarkdown>
    </div>
  )
}
