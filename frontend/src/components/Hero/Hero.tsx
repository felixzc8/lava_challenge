import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <span className={styles.labelTop}>ADJUSTABLE</span>
        <h1 className={styles.backgroundText}>SHOP ALL</h1>
        <div className={styles.shoeContainer}>
          <img
            src="/images/sport-shoes.png"
            alt="Featured Sport Shoe"
            className={styles.heroShoe}
          />
          <div className={styles.shadow}></div>
        </div>
        <span className={styles.labelBottom}>SOFT PAD</span>
      </div>
    </section>
  )
}
