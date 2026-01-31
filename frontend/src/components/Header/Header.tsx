'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import AuthModal from '@/components/AuthModal'
import styles from './Header.module.css'

const navLinks = [
  { label: 'Women', href: '/search?gender=women' },
  { label: 'Men', href: '/search?gender=men' },
  { label: 'Kids', href: '#' },
  { label: 'Classic', href: '#' },
  { label: 'Sport', href: '#' },
  { label: 'Sale', href: '#' },
]

export default function Header() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const { user, logout, cart, favorites } = useAuth()

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const favoritesCount = favorites.length

  return (
    <header className={styles.header}>
      <div className={styles.announcementBar}>
        <p>New here? Save 20% with code: YR24</p>
      </div>
      <nav className={styles.nav}>
        <div className={styles.navLeft}>
          <Link href="/" className={styles.logo}>
            <img src="/icons/logo.svg" alt="Logo" width={30} height={30} />
          </Link>
          <ul className={styles.navLinks}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`${styles.navLink} ${hoveredLink === link.label ? styles.navLinkHovered : ''}`}
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.navRight}>
          <Link href="/favorites" className={styles.iconButton}>
            <img src="/icons/heart-outline.svg" alt="Wishlist" width={18} height={17} />
            {favoritesCount > 0 && <span className={styles.badge}>{favoritesCount}</span>}
          </Link>
          <Link href="/cart" className={styles.iconButton}>
            <img src="/icons/cart.svg" alt="Cart" width={24} height={24} />
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>
          {user ? (
            <div className={styles.userMenu}>
              <span className={styles.username}>{user.username}</span>
              <button onClick={logout} className={styles.logoutButton}>
                Logout
              </button>
            </div>
          ) : (
            <button className={styles.iconButton} onClick={() => setShowAuthModal(true)}>
              <img src="/icons/user.svg" alt="Account" width={24} height={24} />
            </button>
          )}
        </div>
      </nav>
      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </header>
  )
}
