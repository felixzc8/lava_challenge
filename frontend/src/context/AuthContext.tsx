'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

interface User {
  id: number
  email: string
  username: string
}

interface Product {
  id: number
  name: string
  price: number
  original_price?: number
  image: string
  rating: number
  review_count: number
  discount?: number
}

interface CartItem {
  id: number
  product_id: number
  quantity: number
  product: Product
}

interface Favorite {
  id: number
  product_id: number
  product: Product
}

interface AuthContextType {
  user: User | null
  cart: CartItem[]
  favorites: Favorite[]
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, username: string, password: string) => Promise<void>
  logout: () => void
  addToCart: (productId: number) => Promise<void>
  removeFromCart: (itemId: number) => Promise<void>
  addToFavorites: (productId: number) => Promise<void>
  removeFromFavorites: (productId: number) => Promise<void>
  isFavorite: (productId: number) => boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [favorites, setFavorites] = useState<Favorite[]>([])

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      setUser(JSON.parse(stored))
    }
  }, [])

  useEffect(() => {
    if (user) {
      fetchCart()
      fetchFavorites()
    } else {
      setCart([])
      setFavorites([])
    }
  }, [user])

  const fetchCart = async () => {
    if (!user) return
    const res = await fetch(`${API_URL}/api/cart/?user_id=${user.id}`)
    if (res.ok) {
      setCart(await res.json())
    }
  }

  const fetchFavorites = async () => {
    if (!user) return
    const res = await fetch(`${API_URL}/api/favorites/?user_id=${user.id}`)
    if (res.ok) {
      setFavorites(await res.json())
    }
  }

  const login = async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.detail)
    }
    const data = await res.json()
    setUser(data)
    localStorage.setItem('user', JSON.stringify(data))
  }

  const signup = async (email: string, username: string, password: string) => {
    const res = await fetch(`${API_URL}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, username, password }),
    })
    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.detail)
    }
    const data = await res.json()
    setUser(data)
    localStorage.setItem('user', JSON.stringify(data))
  }

  const logout = () => {
    setUser(null)
    setCart([])
    setFavorites([])
    localStorage.removeItem('user')
  }

  const addToCart = async (productId: number) => {
    if (!user) return
    const res = await fetch(`${API_URL}/api/cart/?user_id=${user.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product_id: productId, quantity: 1 }),
    })
    if (res.ok) {
      fetchCart()
    }
  }

  const removeFromCart = async (itemId: number) => {
    if (!user) return
    await fetch(`${API_URL}/api/cart/${itemId}?user_id=${user.id}`, {
      method: 'DELETE',
    })
    fetchCart()
  }

  const addToFavorites = async (productId: number) => {
    if (!user) return
    const res = await fetch(`${API_URL}/api/favorites/?user_id=${user.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product_id: productId }),
    })
    if (res.ok) {
      fetchFavorites()
    }
  }

  const removeFromFavorites = async (productId: number) => {
    if (!user) return
    await fetch(`${API_URL}/api/favorites/${productId}?user_id=${user.id}`, {
      method: 'DELETE',
    })
    fetchFavorites()
  }

  const isFavorite = (productId: number) => {
    return favorites.some((f) => f.product_id === productId)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        cart,
        favorites,
        login,
        signup,
        logout,
        addToCart,
        removeFromCart,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
