'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import StarRating from '@/components/StarRating'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  id: number
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  image: string
  discount?: number
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  rating,
  reviewCount,
  image,
  discount,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { user, addToCart, addToFavorites, removeFromFavorites, isFavorite } = useAuth()
  const favorited = isFavorite(id)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user) return
    if (favorited) {
      removeFromFavorites(id)
    } else {
      addToFavorites(id)
    }
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user) return
    addToCart(id)
  }

  return (
    <div
      className={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/product/${id}`} className={styles.imageContainer}>
        {discount && (
          <div className={styles.discountBadge}>
            -{discount}%
          </div>
        )}
        <button
          className={`${styles.wishlistButton} ${favorited ? styles.favorited : ''}`}
          onClick={handleFavoriteClick}
        >
          <img
            src={favorited ? '/icons/heart-filled.svg' : '/icons/heart-small.svg'}
            alt={favorited ? 'Remove from wishlist' : 'Add to wishlist'}
          />
        </button>
        <div className={styles.imageWrapper}>
          <img
            src={image}
            alt={name}
            className={styles.productImage}
          />
        </div>
        {isHovered && (
          <button className={styles.addToCart} onClick={handleAddToCart}>
            Add To Cart
          </button>
        )}
      </Link>
      <Link href={`/product/${id}`} className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.priceContainer}>
          <span className={originalPrice ? styles.salePrice : styles.price}>
            ${price}
          </span>
          {originalPrice && (
            <span className={styles.originalPrice}>${originalPrice}</span>
          )}
        </div>
        <StarRating rating={rating} reviewCount={reviewCount} />
      </Link>
    </div>
  )
}
