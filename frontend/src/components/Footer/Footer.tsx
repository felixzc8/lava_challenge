import styles from './Footer.module.css'

const socialLinks = [
  { name: 'Facebook', icon: '/icons/facebook.svg' },
  { name: 'Instagram', icon: '/icons/instagram.svg' },
  { name: 'X', icon: '/icons/x-twitter.svg' },
  { name: 'LinkedIn', icon: '/icons/linkedin.svg' },
  { name: 'YouTube', icon: '/icons/youtube.svg' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.column}>
            <img src="/icons/footer-logo.svg" alt="Logo" className={styles.logo} />
            <div className={styles.info}>
              <div className={styles.infoBlock}>
                <p className={styles.label}>Address:</p>
                <p className={styles.value}>USA, California</p>
              </div>
              <div className={styles.infoBlock}>
                <p className={styles.label}>Contact:</p>
                <div className={styles.contactLinks}>
                  <a href="tel:18001234567" className={styles.link}>1800 123 4567</a>
                  <a href="mailto:javaria.y2b@gmail.com" className={styles.link}>javaria.y2b@gmail.com</a>
                </div>
              </div>
              <div className={styles.socialLinks}>
                {socialLinks.map((social) => (
                  <a key={social.name} href="#" className={styles.socialLink} aria-label={social.name}>
                    <img src={social.icon} alt={social.name} width={24} height={24} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className={styles.credits}>
          <div className={styles.divider}></div>
          <p className={styles.copyright}>© 2023 Javaria. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
