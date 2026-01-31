'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Header from '@/components/Header'
import ProductCard from '@/components/ProductCard'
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
  gender?: string
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const gender = searchParams.get('gender')
  const query = searchParams.get('q')

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      const params = new URLSearchParams()
      if (gender) params.append('gender', gender)
      if (query) params.append('search', query)

      const res = await fetch(`${API_URL}/api/products?${params.toString()}`)
      if (res.ok) {
        setProducts(await res.json())
      }
      setLoading(false)
    }
    fetchProducts()
  }, [gender, query])

  const getTitle = () => {
    if (gender === 'women') return "Women's Collection"
    if (gender === 'men') return "Men's Collection"
    if (query) return `Search results for "${query}"`
    return 'All Products'
  }

  return (
    <main className={styles.main}>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.title}>{getTitle()}</h1>
        {loading ? (
          <p className={styles.message}>Loading...</p>
        ) : products.length === 0 ? (
          <p className={styles.message}>No products found.</p>
        ) : (
          <div className={styles.grid}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                originalPrice={product.original_price}
                rating={product.rating}
                reviewCount={product.review_count}
                image={product.image}
                discount={product.discount}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
