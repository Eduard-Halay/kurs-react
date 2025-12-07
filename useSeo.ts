import { useEffect } from 'react'

interface SeoConfig {
  title: string
  description?: string
}

export function useSeo({ title, description }: SeoConfig) {
  useEffect(() => {
    const previousTitle = document.title
    const previousDescriptionMeta = document.querySelector("meta[name='description']") as HTMLMetaElement | null
    const originalDescription = previousDescriptionMeta?.content

    document.title = title

    let meta = previousDescriptionMeta
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }

    if (description) {
      meta.content = description
    }

    return () => {
      document.title = previousTitle
      if (description && meta) {
        if (originalDescription) {
          meta.content = originalDescription
        } else {
          meta.remove()
        }
      }
    }
  }, [title, description])
}
