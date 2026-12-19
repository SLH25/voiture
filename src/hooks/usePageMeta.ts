import { useEffect } from 'react'

export interface PageMeta {
  title: string
  description?: string
}

/** Update the document title and meta description for the current page. */
export function usePageMeta({ title, description }: PageMeta): void {
  useEffect(() => {
    document.title = title

    if (!description) {
      return
    }

    const tag = document.querySelector('meta[name="description"]')
    if (tag) {
      tag.setAttribute('content', description)
    }
  }, [title, description])
}
