import { motion } from 'framer-motion';
import course from '../../../data/courses/aiCreatorProgram';
import { CountUp, fadeUp, stagger } from '../ui';
import styles from '../AICourse.module.css';

export default function StatsBand() {
  return (
    <section className={styles.statsBand} aria-label="Program at a glance">
      <motion.div
        className={`container ${styles.statsGrid}`}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger(0.1)}
      >
        {course.stats.map(s => (
          <motion.div key={s.label} variants={fadeUp} className={styles.stat}>
            <CountUp to={s.value} suffix={s.suffix} className={styles.statNum} />
            <span className={styles.statLabel}>{s.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
