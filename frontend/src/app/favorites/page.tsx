'use client'

import { useAuth } from '@/context/AuthContext'
import Header from '@/components/Header'
import ProductCard from '@/components/ProductCard'
import styles from './page.module.css'

export default function FavoritesPage() {
  const { user, favorites } = useAuth()

  return (
    <main className={styles.main}>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.title}>My Favorites</h1>
        {!user ? (
          <p className={styles.message}>Please log in to view your favorites.</p>
        ) : favorites.length === 0 ? (
          <p className={styles.message}>You haven&apos;t added any favorites yet.</p>
        ) : (
          <div className={styles.grid}>
            {favorites.map((item) => (
              <ProductCard
                key={item.id}
                id={item.product_id}
                name={item.product.name}
                price={item.product.price}
                originalPrice={item.product.original_price}
                rating={item.product.rating}
                reviewCount={item.product.review_count}
                image={item.product.image}
                discount={item.product.discount}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
