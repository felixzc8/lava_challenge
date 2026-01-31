import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProductGrid from '@/components/ProductGrid'
import Services from '@/components/Services'
import Footer from '@/components/Footer'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <Header />
      <Hero />
      <ProductGrid />
      <Services />
      <Footer />
    </main>
  )
}
