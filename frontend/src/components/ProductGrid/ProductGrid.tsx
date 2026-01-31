'use client'

import { useState, useEffect } from 'react'
import Button from '@/components/Button'
import ProductCard from '@/components/ProductCard'
import styles from './ProductGrid.module.css'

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
  is_trending: boolean
  is_new_arrival: boolean
}

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])
  const [filter, setFilter] = useState<'new_arrival' | 'trending'>('new_arrival')

  useEffect(() => {
    const fetchProducts = async () => {
      const param = filter === 'new_arrival' ? 'new_arrival=true' : 'trending=true'
      const res = await fetch(`${API_URL}/api/products/?${param}`)
      const data = await res.json()
      setProducts(data)
    }
    fetchProducts()
  }, [filter])

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.filters}>
          <Button
            variant="purple"
            onClick={() => setFilter('new_arrival')}
            active={filter === 'new_arrival'}
          >
            NEW ARRIVALS
          </Button>
          <Button
            variant="olive"
            onClick={() => setFilter('trending')}
            active={filter === 'trending'}
          >
            WHAT&apos;S TRENDING
          </Button>
        </div>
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
        <div className={styles.divider}></div>
      </div>
    </section>
  )
}
