import { motion } from 'framer-motion';
import { FiExternalLink, FiZap } from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { Reveal, fadeUp, stagger } from '../ui';
import styles from '../AICourse.module.css';

const { almondAI, months } = course;

export default function AlmondAI() {
  return (
    <section className={styles.sectionTight} aria-labelledby="almond-title">
      <div className="container">
        <Reveal className={styles.almond}>
          <div className={styles.almondGlow} aria-hidden="true" />
          <div className={styles.almondOrbit} aria-hidden="true">
            <span className={styles.orbitCore}><FiZap /></span>
            <span className={`${styles.orbitRing} ${styles.ring1}`}><i /></span>
            <span className={`${styles.orbitRing} ${styles.ring2}`}><i /></span>
            <span className={`${styles.orbitRing} ${styles.ring3}`}><i /></span>
          </div>

          <div className={styles.almondCopy}>
            <span className={styles.eyebrow}><span className={styles.eyebrowDot} /> Primary AI Learning Platform</span>
            <h2 id="almond-title" className={styles.h2}>
              {almondAI.name} <span className={styles.shine}>{almondAI.subtitle}</span>
            </h2>
            <p className={styles.bodyText}>{almondAI.description}</p>

            <motion.ol
              className={styles.almondSteps}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger(0.12, 0.2)}
            >
              {almondAI.usage.map((u, i) => (
                <motion.li key={u.month} variants={fadeUp} style={{ '--c': months[i].color }}>
                  <span className={styles.almondStepTag}>{u.month}</span>
                  <span>{u.text}</span>
                </motion.li>
              ))}
            </motion.ol>

            <a href={almondAI.url} target="_blank" rel="noopener noreferrer" className={styles.btnGlow}>
              Explore AlmondAI <FiExternalLink />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
