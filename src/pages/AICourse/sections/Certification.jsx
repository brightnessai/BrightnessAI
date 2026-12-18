import { motion } from 'framer-motion';
import { FiCheck, FiAward, FiImage, FiFilm, FiShoppingCart } from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { SectionHead, Reveal, fadeUp, stagger } from '../ui';
import styles from '../AICourse.module.css';

const badgeIcons = [<FiImage />, <FiFilm />, <FiShoppingCart />];
const badgeColors = ['var(--m1)', 'var(--m2)', 'var(--m3)'];
const maxWeight = Math.max(...course.assessment.map(a => a.weight));

function WeightageChart() {
  return (
    <Reveal className={styles.assessCard}>
      <div className={styles.assessHead}>
        <h3 className={styles.h3}>Assessment weightage</h3>
        <span className={styles.assessTotal}>Total <b>100%</b></span>
      </div>
      <ul className={styles.bars} aria-label="Assessment weightage by component">
        {course.assessment.map((a, i) => (
          <li key={a.label} className={styles.barRow} title={`${a.label}: ${a.weight}% of your final score`}>
            <span className={styles.barLabel}>{a.label}</span>
            <span className={styles.barTrack}>
              <motion.span
                className={styles.barFill}
                initial={{ width: 0 }}
                whileInView={{ width: `${(a.weight / maxWeight) * 100}%` }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
            <span className={styles.barValue}>{a.weight}%</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function Certification() {
  return (
    <section id="certification" className={`${styles.section} ${styles.sectionAlt}`}>
      <div className="container">
        <SectionHead
          label="Assessment & Certification"
          title="Earn a certificate"
          accent="that proves skill."
          subtitle="Graded on real work, not just attendance. Finish strong and graduate with one professional certificate and three skill badges."
        />

        <div className={styles.certGrid}>
          <div className={styles.certLeft}>
            <WeightageChart />

            <Reveal className={styles.eligCard} delay={0.1}>
              <h3 className={styles.h3}>Certification eligibility</h3>
              <motion.ul initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger(0.1, 0.2)}>
                {course.eligibility.map(e => (
                  <motion.li key={e} variants={fadeUp}>
                    <span className={styles.checkDot}><FiCheck /></span> {e}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          </div>

          <div className={styles.certRight}>
            <motion.div
              className={styles.certificate}
              initial={{ opacity: 0, rotate: -4, y: 40 }}
              whileInView={{ opacity: 1, rotate: -2, y: 0 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
            >
              <div className={styles.certInner}>
                <span className={styles.certSmall}>Certificate of Completion</span>
                <span className={styles.certPresented}>This certifies that</span>
                <span className={styles.certName}>Your Name</span>
                <span className={styles.certPresented}>has successfully completed the program and is awarded the title</span>
                <strong className={styles.certTitle}>{course.certificateTitle}</strong>
                <div className={styles.certFoot}>
                  <span>BrightnessAI</span>
                  <span className={styles.certSeal}><FiAward /></span>
                  <span>Powered by AlmondAI</span>
                </div>
              </div>
            </motion.div>

            <div className={styles.badgesHead}>Plus 3 skill badges</div>
            <motion.ul
              className={styles.badges}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger(0.12, 0.2)}
            >
              {course.badges.map((b, i) => (
                <motion.li key={b} variants={fadeUp} className={styles.skillBadge} style={{ '--c': badgeColors[i] }}>
                  <span className={styles.skillBadgeIcon}>{badgeIcons[i]}</span>
                  <span>{b}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
