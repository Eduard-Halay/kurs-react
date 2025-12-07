import React, { createContext, useContext, useEffect, useState } from 'react'
import { Post } from '../types/Post'

interface PostContextType {
  posts: Post[]
  addPost: (data: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) => void
  updatePost: (id: string, data: Partial<Omit<Post, 'id'>>) => void
  deletePost: (id: string) => void
}

const STORAGE_KEY = 'eduard_blog_posts_v1'

const PostContext = createContext<PostContextType | undefined>(undefined)

function generateId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (crypto as any).randomUUID() as string
  }
  return Date.now().toString()
}

export const PostProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Post[]
        if (Array.isArray(parsed)) {
          setPosts(parsed)
        }
      }
    } catch {
      // ignore corrupted storage
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    } catch {
      // ignore write errors
    }
  }, [posts])

  function addPost(data: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString()
    const newPost: Post = {
      id: generateId(),
      createdAt: now,
      updatedAt: now,
      ...data,
    }
    setPosts(prev => [newPost, ...prev])
  }

  function updatePost(id: string, data: Partial<Omit<Post, 'id'>>) {
    setPosts(prev =>
      prev.map(p =>
        p.id === id
          ? {
              ...p,
              ...data,
              updatedAt: new Date().toISOString(),
            }
          : p,
      ),
    )
  }

  function deletePost(id: string) {
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  return (
    <PostContext.Provider value={{ posts, addPost, updatePost, deletePost }}>
      {children}
    </PostContext.Provider>
  )
}

export function usePosts() {
  const ctx = useContext(PostContext)
  if (!ctx) {
    throw new Error('usePosts must be used within PostProvider')
  }
  return ctx
}
