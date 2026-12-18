import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiCheck, FiMessageCircle } from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { contact, formatINR, CountUp, Reveal } from '../ui';
import styles from '../AICourse.module.css';

const { pricing } = course;

const includes = [
  '90 days · 36 hours of live classes',
  'Recorded classes for revision',
  'Hands-on training on AlmondAI',
  '4 major projects incl. real capstone',
  'Trainer feedback & doubt support',
  'Certificate + 3 skill badges',
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.pricingSection}>
      <div className={styles.pricingBg} aria-hidden="true">
        <div className={`${styles.blob} ${styles.blobA}`} />
        <div className={`${styles.blob} ${styles.blobB}`} />
      </div>
      <div className={`container ${styles.pricingInner}`}>
        <Reveal className={styles.pricingCopy}>
          <span className={styles.eyebrow}><span className={styles.eyebrowDot} /> Course Fee & Enrollment</span>
          <h2 className={styles.h2}>
            Start your AI career for <span className={styles.shine}>60% less.</span>
          </h2>
          <p className={styles.bodyText}>
            Enroll through a quick call. Our team will answer your questions, share batch details and help you get started.
          </p>
          <ul className={styles.includes}>
            {includes.map(t => <li key={t}><FiCheck /> {t}</li>)}
          </ul>
        </Reveal>

        <motion.div
          className={styles.bigPrice}
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        >
          <div className={styles.bigPriceBadge}>
            <span>{pricing.discountPercent}%</span>
            <small>OFF</small>
          </div>
          <span className={styles.priceLabel}>{pricing.offerLabel}</span>
          <span className={styles.bigWas}>
            Regular fee <s>{formatINR(pricing.original)}</s>
          </span>
          <span className={styles.bigNow}>
            ₹<CountUp to={pricing.discounted} duration={1.4} />
          </span>
          <span className={styles.priceSave}>
            Save {formatINR(pricing.original - pricing.discounted)} · one-time fee
          </span>

          <a href={contact.tel} className={styles.btnGlow} style={{ width: '100%', justifyContent: 'center' }}>
            <FiPhone /> Call Now: {contact.phone}
          </a>
          <div className={styles.contactRow}>
            <a href={contact.mailto} className={styles.btnGhost}><FiMail /> Email us</a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
              <FiMessageCircle /> WhatsApp
            </a>
          </div>
          <span className={styles.contactEmail}>{contact.email}</span>
        </motion.div>
      </div>
    </section>
  );
}
