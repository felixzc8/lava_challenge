'use client'

import { useAuth } from '@/context/AuthContext'
import Header from '@/components/Header'
import styles from './page.module.css'

export default function CartPage() {
  const { user, cart, removeFromCart } = useAuth()

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  return (
    <main className={styles.main}>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.title}>Shopping Cart</h1>
        {!user ? (
          <p className={styles.message}>Please log in to view your cart.</p>
        ) : cart.length === 0 ? (
          <p className={styles.message}>Your cart is empty.</p>
        ) : (
          <div className={styles.content}>
            <div className={styles.items}>
              {cart.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className={styles.itemImage}
                  />
                  <div className={styles.itemInfo}>
                    <h3 className={styles.itemName}>{item.product.name}</h3>
                    <p className={styles.itemPrice}>${item.product.price}</p>
                    <p className={styles.itemQuantity}>Quantity: {item.quantity}</p>
                  </div>
                  <button
                    className={styles.removeButton}
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className={styles.summary}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>{subtotal >= 140 ? 'Free' : '$10.00'}</span>
              </div>
              <div className={styles.summaryTotal}>
                <span>Total</span>
                <span>${(subtotal + (subtotal >= 140 ? 0 : 10)).toFixed(2)}</span>
              </div>
              <button className={styles.checkoutButton}>Checkout</button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
