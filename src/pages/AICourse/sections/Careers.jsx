import { motion } from 'framer-motion';
import { FiBriefcase, FiTrendingUp, FiInfo, FiArrowUpRight } from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { SectionHead, Reveal, fadeUp, stagger } from '../ui';
import styles from '../AICourse.module.css';

function Column({ icon, title, sub, items, color, delay }) {
  return (
    <Reveal className={styles.careerCol} delay={delay} style={{ '--c': color }}>
      <div className={styles.careerHead}>
        <span className={styles.careerIcon}>{icon}</span>
        <div>
          <h3 className={styles.h3}>{title}</h3>
          <span className={styles.careerSub}>{sub}</span>
        </div>
      </div>
      <motion.ul
        className={styles.careerList}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={stagger(0.06, 0.2)}
      >
        {items.map(r => (
          <motion.li key={r} variants={fadeUp}>
            {r} <FiArrowUpRight />
          </motion.li>
        ))}
      </motion.ul>
    </Reveal>
  );
}

export default function Careers() {
  const { careers } = course;
  return (
    <section id="careers" className={styles.section}>
      <div className="container">
        <SectionHead
          center
          label="Career Opportunities"
          title="Get hired, freelance,"
          accent="or build your own."
        />
        <div className={styles.careerGrid}>
          <Column
            icon={<FiBriefcase />}
            title="Job roles"
            sub={`${careers.jobs.length} in-demand positions`}
            items={careers.jobs}
            color="var(--m1)"
          />
          <Column
            icon={<FiTrendingUp />}
            title="Freelancing & entrepreneurship"
            sub={`${careers.freelance.length} business paths`}
            items={careers.freelance}
            color="var(--m3)"
            delay={0.1}
          />
        </div>
        <p className={`${styles.noteBox} ${styles.noteCenter}`}><FiInfo /> {careers.note}</p>
      </div>
    </section>
  );
}
