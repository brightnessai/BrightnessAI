import { motion } from 'framer-motion';
import {
  FiZap, FiMessageCircle, FiImage, FiFilm, FiMic, FiTrendingUp, FiBarChart2, FiShoppingCart, FiPhoneCall, FiInfo,
} from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { SectionHead, fadeUp, stagger } from '../ui';
import styles from '../AICourse.module.css';

const catIcons = [<FiZap />, <FiMessageCircle />, <FiImage />, <FiFilm />, <FiMic />, <FiTrendingUp />, <FiBarChart2 />, <FiShoppingCart />, <FiPhoneCall />];
const catColors = ['#FFD700', '#6C63FF', '#A78BFA', '#FF6584', '#F472B6', '#38BDF8', '#2DD4BF', '#34D399', '#22C55E'];

const allTools = course.tools.flatMap(c => c.items);
const half = Math.ceil(allTools.length / 2);
const rowA = allTools.slice(0, half);
const rowB = allTools.slice(half);

function Marquee({ items, reverse }) {
  // duplicated once so the loop is seamless
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={`${styles.marqueeTrack} ${reverse ? styles.marqueeReverse : ''}`}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className={styles.marqueeItem}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export default function Tools() {
  return (
    <section id="tools" className={styles.section}>
      <div className="container">
        <SectionHead
          center
          label="AI Tools & Software"
          title="Master the"
          accent="industry stack."
          subtitle={`${allTools.length} professional tools across AI creation, marketing, analytics and e-commerce.`}
        />
      </div>

      <div className={styles.marqueeWrap}>
        <Marquee items={rowA} />
        <Marquee items={rowB} reverse />
      </div>

      <div className="container">
        <motion.ul
          className={styles.toolGrid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger(0.06)}
        >
          {course.tools.map((c, i) => (
            <motion.li
              key={c.category}
              variants={fadeUp}
              className={`${styles.toolCard} ${i === 0 ? styles.toolCardPrimary : ''}`}
              style={{ '--c': catColors[i] }}
            >
              <span className={styles.toolIcon}>{catIcons[i]}</span>
              <span className={styles.toolCat}>{c.category}</span>
              <span className={styles.toolItems}>
                {c.items.map(t => <span key={t} className={styles.toolChip}>{t}</span>)}
              </span>
            </motion.li>
          ))}
        </motion.ul>
        <p className={`${styles.noteBox} ${styles.noteCenter}`}><FiInfo /> {course.toolsNote}</p>
      </div>
    </section>
  );
}
