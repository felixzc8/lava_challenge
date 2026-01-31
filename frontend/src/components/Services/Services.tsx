import styles from './Services.module.css'

const services = [
  {
    id: 1,
    icon: 'delivery',
    title: 'FREE AND FAST DELIVERY',
    description: 'Free delivery for all orders over $140',
  },
  {
    id: 2,
    icon: 'support',
    title: '24/7 CUSTOMER SERVICE',
    description: 'Friendly 24/7 customer support',
  },
  {
    id: 3,
    icon: 'guarantee',
    title: 'MONEY BACK GUARANTEE',
    description: 'We return money within 30 days',
  },
]

function ServiceIcon({ type }: { type: string }) {
  return (
    <div className={styles.iconWrapper}>
      <div className={styles.iconCircle}>
        <div className={styles.iconInner}>
          {type === 'delivery' && (
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M26.6667 31.6667C28.5076 31.6667 30 30.1743 30 28.3333C30 26.4924 28.5076 25 26.6667 25C24.8257 25 23.3333 26.4924 23.3333 28.3333C23.3333 30.1743 24.8257 31.6667 26.6667 31.6667Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13.3333 31.6667C15.1743 31.6667 16.6667 30.1743 16.6667 28.3333C16.6667 26.4924 15.1743 25 13.3333 25C11.4924 25 10 26.4924 10 28.3333C10 30.1743 11.4924 31.6667 13.3333 31.6667Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M23.3333 28.3333H16.6667M23.3333 28.3333V11.6667H3.33334V28.3333H10M23.3333 28.3333H30V20L26.6667 15H23.3333V20M3.33334 18.3333H10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          {type === 'support' && (
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.3333 25C13.3333 25 15 26.6667 20 26.6667C25 26.6667 26.6667 25 26.6667 25" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20 33.3333C27.3638 33.3333 33.3333 27.3638 33.3333 20C33.3333 12.6362 27.3638 6.66667 20 6.66667C12.6362 6.66667 6.66667 12.6362 6.66667 20C6.66667 27.3638 12.6362 33.3333 20 33.3333Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M25 16.6667H25.0167M15 16.6667H15.0167" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20 33.3333V36.6667" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          {type === 'guarantee' && (
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 36.6667C20 36.6667 33.3333 30 33.3333 20V8.33334L20 3.33334L6.66667 8.33334V20C6.66667 30 20 36.6667 20 36.6667Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15 20L18.3333 23.3333L25 16.6667" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {services.map((service) => (
          <div key={service.id} className={styles.serviceCard}>
            <ServiceIcon type={service.icon} />
            <div className={styles.content}>
              <h3 className={styles.title}>{service.title}</h3>
              <p className={styles.description}>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
