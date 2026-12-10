import { useEffect } from 'react'
import { pageTitle } from '../data/seo'

/** Ставит title и meta description для текущей страницы. */
export function usePageMeta(title: string | null, description: string): void {
  useEffect(() => {
    document.title = pageTitle(title)
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.name = 'description'
      document.head.appendChild(tag)
    }
    tag.content = description
  }, [title, description])
}
