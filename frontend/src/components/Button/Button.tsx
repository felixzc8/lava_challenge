'use client'

import { useState } from 'react'
import styles from './Button.module.css'

interface ButtonProps {
  children: React.ReactNode
  variant: 'purple' | 'olive'
  onClick?: () => void
  active?: boolean
}

export default function Button({ children, variant, onClick, active = true }: ButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      className={`${styles.button} ${styles[variant]} ${isHovered || !active ? styles.hovered : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
