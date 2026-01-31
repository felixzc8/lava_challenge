'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Header from '@/components/Header'
import StarRating from '@/components/StarRating'
import styles from './page.module.css'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

interface Product {
  id: number
  name: string
  price: number
  original_price?: number
  image: string
  rating: number
  review_count: number
  discount?: number
  category?: string
}

export default function ProductPage() {
  const params = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const { user, addToCart, addToFavorites, removeFromFavorites, isFavorite } = useAuth()

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`${API_URL}/api/products/${params.id}`)
      if (res.ok) {
        setProduct(await res.json())
      }
      setLoading(false)
    }
    fetchProduct()
  }, [params.id])

  if (loading) {
    return (
      <main className={styles.main}>
        <Header />
        <div className={styles.container}>
          <p className={styles.loading}>Loading...</p>
        </div>
      </main>
    )
  }

  if (!product) {
    return (
      <main className={styles.main}>
        <Header />
        <div className={styles.container}>
          <p className={styles.error}>Product not found.</p>
        </div>
      </main>
    )
  }

  const favorited = isFavorite(product.id)

  const handleAddToCart = () => {
    if (!user) return
    addToCart(product.id)
  }

  const handleFavoriteClick = () => {
    if (!user) return
    if (favorited) {
      removeFromFavorites(product.id)
    } else {
      addToFavorites(product.id)
    }
  }

  return (
    <main className={styles.main}>
      <Header />
      <div className={styles.container}>
        <div className={styles.productLayout}>
          <div className={styles.imageSection}>
            <div className={styles.imageContainer}>
              {product.discount && (
                <span className={styles.discountBadge}>-{product.discount}%</span>
              )}
              <img src={product.image} alt={product.name} className={styles.productImage} />
            </div>
          </div>
          <div className={styles.infoSection}>
            <h1 className={styles.productName}>{product.name}</h1>
            <div className={styles.ratingRow}>
              <StarRating rating={product.rating} reviewCount={product.review_count} />
            </div>
            <div className={styles.priceRow}>
              {product.original_price ? (
                <>
                  <span className={styles.salePrice}>${product.price}</span>
                  <span className={styles.originalPrice}>${product.original_price}</span>
                </>
              ) : (
                <span className={styles.price}>${product.price}</span>
              )}
            </div>
            <p className={styles.description}>
              Premium quality footwear designed for comfort and style.
              Features advanced cushioning technology and durable construction
              for all-day wear.
            </p>
            <div className={styles.actions}>
              <button className={styles.addToCartButton} onClick={handleAddToCart}>
                Add To Cart
              </button>
              <button
                className={`${styles.favoriteButton} ${favorited ? styles.favorited : ''}`}
                onClick={handleFavoriteClick}
              >
                <img
                  src={favorited ? '/icons/heart-filled.svg' : '/icons/heart-outline.svg'}
                  alt={favorited ? 'Remove from favorites' : 'Add to favorites'}
                />
              </button>
            </div>
            <div className={styles.features}>
              <div className={styles.feature}>
                <img src="/icons/delivery-truck.svg" alt="Delivery" />
                <span>Free delivery over $140</span>
              </div>
              <div className={styles.feature}>
                <img src="/icons/shield-tick.svg" alt="Guarantee" />
                <span>30-day money back guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
