import { motion } from 'framer-motion';
import { FiImage, FiFilm, FiShoppingBag, FiAward, FiCheck } from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { SectionHead, fadeUp, stagger } from '../ui';
import styles from '../AICourse.module.css';

const icons = [<FiImage />, <FiFilm />, <FiShoppingBag />, <FiAward />];
const colors = ['#6C63FF', '#FF6584', '#2DD4BF', '#FFD700'];

export default function Projects() {
  return (
    <section id="projects" className={`${styles.section} ${styles.sectionAlt}`}>
      <div className="container">
        <SectionHead
          label="Major Practical Projects"
          title="Build a portfolio that"
          accent="speaks for you."
          subtitle="Four hands-on projects, ending with a real product marketing and selling campaign."
        />

        <motion.div
          className={styles.projectGrid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger(0.12)}
        >
          {course.projects.map((p, i) => (
            <motion.article
              key={p.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className={`${styles.projectCard} ${p.capstone ? styles.capstone : ''}`}
              style={{ '--c': colors[i] }}
            >
              <span className={styles.projectBigNum} aria-hidden="true">0{i + 1}</span>
              <div className={styles.projectTop}>
                <span className={styles.projectIcon}>{icons[i]}</span>
                <span className={styles.projectKicker}>
                  Project {i + 1}{p.capstone && <b className={styles.capBadge}>Capstone</b>}
                </span>
              </div>
              <h3 className={styles.projectTitle}>{p.title}</h3>
              <ul className={styles.projectTasks}>
                {p.tasks.map(t => <li key={t}><FiCheck /> {t}</li>)}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
