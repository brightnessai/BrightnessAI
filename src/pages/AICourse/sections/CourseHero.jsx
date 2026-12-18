import { motion } from 'framer-motion';
import {
  FiPhone, FiMail, FiArrowDown, FiClock, FiMonitor, FiCalendar, FiUsers,
  FiImage, FiFilm, FiShoppingBag, FiCheck,
} from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { contact, formatINR, fadeUp, stagger } from '../ui';
import styles from '../AICourse.module.css';

const { pricing } = course;

const facts = [
  { icon: <FiClock />, label: '90 Days', sub: 'Duration' },
  { icon: <FiMonitor />, label: '100% Live', sub: 'Online classes' },
  { icon: <FiCalendar />, label: 'Mon – Thu', sub: '45 min / class' },
  { icon: <FiUsers />, label: 'Beginners', sub: '12th pass & up' },
];

const floaters = [
  { icon: <FiImage />, title: '20 AI images', sub: 'Month 1 portfolio', cls: styles.float1, color: 'var(--m1)' },
  { icon: <FiFilm />, title: '30-sec commercial', sub: 'Rendered with AI', cls: styles.float2, color: 'var(--m2)' },
  { icon: <FiShoppingBag />, title: 'Store launched', sub: '5 product listings', cls: styles.float3, color: 'var(--m3)' },
];

export default function CourseHero() {
  return (
    <section className={styles.hero} id="top">
      {/* animated backdrop */}
      <div className={styles.heroBg} aria-hidden="true">
        <div className={`${styles.blob} ${styles.blobA}`} />
        <div className={`${styles.blob} ${styles.blobB}`} />
        <div className={`${styles.blob} ${styles.blobC}`} />
        <div className={styles.grid} />
        <div className={styles.noise} />
      </div>

      <div className={`container ${styles.heroInner}`}>
        <motion.div className={styles.heroCopy} initial="hidden" animate="show" variants={stagger(0.12, 0.1)}>
          <motion.a
            variants={fadeUp}
            href={course.almondAI.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.powered}
          >
            <span className={styles.livePulse} />
            Powered by <strong>{course.poweredBy}</strong>
          </motion.a>

          <motion.h1 variants={fadeUp} className={styles.h1}>
            <span className={styles.shine}>AI Creator</span> &amp; Digital Commerce
            <span className={styles.h1Sub}>Professional Program</span>
          </motion.h1>

          <motion.p variants={fadeUp} className={styles.taglineRow}>
            {course.tagline.map((t, i) => (
              <span key={t} className={styles.taglineWord} style={{ '--i': i }}>
                {t}
              </span>
            ))}
          </motion.p>

          <motion.p variants={fadeUp} className={styles.heroLead}>{course.summary}</motion.p>

          <motion.div variants={fadeUp} className={styles.heroCtas}>
            <a href={contact.tel} className={styles.btnGlow}>
              <FiPhone /> Call to Enroll · {contact.phone}
            </a>
            <a href="#curriculum" className={styles.btnGhost}>
              View Curriculum <FiArrowDown />
            </a>
          </motion.div>

          <motion.ul variants={stagger(0.07)} className={styles.factRow}>
            {facts.map(f => (
              <motion.li key={f.label} variants={fadeUp} className={styles.fact}>
                <span className={styles.factIcon}>{f.icon}</span>
                <span>
                  <strong>{f.label}</strong>
                  <small>{f.sub}</small>
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* price card */}
        <motion.div
          className={styles.heroVisual}
          initial={{ opacity: 0, y: 40, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {floaters.map((f, i) => (
            <motion.div
              key={f.title}
              className={`${styles.floater} ${f.cls}`}
              style={{ '--c': f.color }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.18, type: 'spring', stiffness: 180, damping: 16 }}
            >
              <span className={styles.floaterIcon}>{f.icon}</span>
              <span>
                <strong>{f.title}</strong>
                <small>{f.sub}</small>
              </span>
            </motion.div>
          ))}

          <div className={styles.priceCard}>
            <div className={styles.priceRibbon}>{pricing.discountPercent}% OFF</div>
            <span className={styles.priceLabel}>{pricing.offerLabel}</span>
            <div className={styles.priceRow}>
              <span className={styles.priceNow}>{formatINR(pricing.discounted)}</span>
              <span className={styles.priceWas}>{formatINR(pricing.original)}</span>
            </div>
            <span className={styles.priceSave}>
              You save {formatINR(pricing.original - pricing.discounted)}
            </span>

            <ul className={styles.priceList}>
              {['36 hours of live training', '4 portfolio projects + capstone', 'Certificate + 3 skill badges', 'Recorded classes & doubt support'].map(t => (
                <li key={t}><FiCheck /> {t}</li>
              ))}
            </ul>

            <a href={contact.tel} className={styles.btnGlow} style={{ width: '100%', justifyContent: 'center' }}>
              <FiPhone /> Call Now
            </a>
            <a href={contact.mailto} className={styles.priceMail}>
              <FiMail /> {contact.email}
            </a>
          </div>
        </motion.div>
      </div>

      <a href="#overview" className={styles.scrollCue} aria-label="Scroll to overview">
        <span />
      </a>
    </section>
  );
}
