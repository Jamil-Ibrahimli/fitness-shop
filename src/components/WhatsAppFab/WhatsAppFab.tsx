import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { generalMessage, waLink } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../Icons/Icons'
import styles from './WhatsAppFab.module.css'

const isScrolled = () => window.scrollY > window.innerHeight * 0.6

/**
 * Плавающая кнопка WhatsApp — только на мобильных.
 * Появляется после первого экрана, прячется над футером и на странице товара
 * (там есть своя закреплённая кнопка заказа).
 */
export function WhatsAppFab() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)
  const onProductPage = /^\/catalog\/[^/]+/.test(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(isScrolled())
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const footer = document.getElementById('site-footer')
    if (!footer || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), {
      rootMargin: '0px 0px -40px 0px',
    })
    io.observe(footer)
    return () => io.disconnect()
  }, [])

  const hidden = onProductPage || footerVisible || !scrolled

  return (
    <a
      className={[styles.fab, hidden && styles.hidden].filter(Boolean).join(' ')}
      href={waLink(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp-da yazın"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
    >
      <WhatsAppIcon size={30} />
    </a>
  )
}
