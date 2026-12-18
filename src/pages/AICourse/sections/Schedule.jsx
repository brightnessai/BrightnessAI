import { motion } from 'framer-motion';
import { FiRadio, FiCoffee } from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { SectionHead, fadeUp, stagger } from '../ui';
import styles from '../AICourse.module.css';

export default function Schedule() {
  return (
    <section id="schedule" className={styles.section}>
      <div className="container">
        <SectionHead
          center
          label="Weekly Training Schedule"
          title="4 live days."
          accent="3 days to build."
          subtitle="Short, focused 45-minute live sessions, with Friday to Sunday kept free for practice and projects."
        />

        <motion.ol
          className={styles.weekStrip}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger(0.08)}
        >
          {course.schedule.map((d, i) => (
            <motion.li
              key={d.day}
              variants={fadeUp}
              className={`${styles.dayCard} ${d.live ? styles.dayLive : styles.dayOff}`}
              style={{ '--i': i }}
            >
              <span className={styles.dayName}>
                <abbr title={d.full}>{d.day}</abbr>
              </span>
              <span className={styles.dayStatus}>
                {d.live ? <><span className={styles.livePulse} /> LIVE</> : <><FiCoffee /> Practice</>}
              </span>
              <span className={styles.daySession}>{d.session}</span>
              <span className={styles.dayDur}>{d.live && <FiRadio />} {d.duration}</span>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
