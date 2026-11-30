import { useEffect } from 'react'
import { store } from '../data/store'

const SUFFIX = `${store.name} — idman qidası, ${store.city}`

/** Ставит title и meta description для текущей страницы. */
export function usePageMeta(title: string | null, description: string): void {
  useEffect(() => {
    document.title = title ? `${title} · ${SUFFIX}` : `${SUFFIX}`
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.name = 'description'
      document.head.appendChild(tag)
    }
    tag.content = description
  }, [title, description])
}
