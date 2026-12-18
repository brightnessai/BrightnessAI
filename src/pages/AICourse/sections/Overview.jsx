import { motion } from 'framer-motion';
import {
  FiClock, FiMonitor, FiUsers, FiCpu, FiWatch, FiCalendar, FiRadio, FiPieChart, FiLayers,
  FiVideo, FiPlayCircle, FiEdit3, FiRepeat, FiUploadCloud, FiMessageSquare, FiHelpCircle,
  FiImage, FiFilm, FiShoppingBag, FiInfo,
} from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { SectionHead, Reveal, fadeUp, stagger } from '../ui';
import styles from '../AICourse.module.css';

const detailIcons = {
  duration: <FiClock />, mode: <FiMonitor />, eligibility: <FiUsers />, prior: <FiCpu />,
  class: <FiWatch />, schedule: <FiCalendar />, live: <FiRadio />, approach: <FiPieChart />, platform: <FiLayers />,
};
const formatIcons = {
  live: <FiVideo />, recorded: <FiPlayCircle />, assignments: <FiEdit3 />, practice: <FiRepeat />,
  projects: <FiUploadCloud />, feedback: <FiMessageSquare />, support: <FiHelpCircle />,
};
const monthIcons = [<FiImage key="i" />, <FiFilm key="f" />, <FiShoppingBag key="s" />];

function Journey() {
  return (
    <div className={styles.journey}>
      <svg className={styles.journeyPath} viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="jg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6C63FF" />
            <stop offset="50%" stopColor="#FF6584" />
            <stop offset="100%" stopColor="#2DD4BF" />
          </linearGradient>
        </defs>
        <motion.path
          d="M50 10 C 90 80, 10 120, 50 150 S 90 230, 50 290"
          fill="none"
          stroke="url(#jg)"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
      </svg>
      {course.months.map((m, i) => (
        <motion.div
          key={m.id}
          className={styles.journeyStep}
          style={{ '--c': m.color }}
          initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: 0.3 + i * 0.4, duration: 0.6 }}
        >
          <span className={styles.journeyNode}>{monthIcons[i]}</span>
          <div>
            <span className={styles.journeyMonth}>{m.label} · {m.short}</span>
            <strong className={styles.journeyTitle}>{m.title}</strong>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Overview() {
  return (
    <section id="overview" className={styles.section}>
      <div className="container">
        <div className={styles.overviewGrid}>
          <div>
            <SectionHead label="Course Overview" title="From prompt to" accent="profit." />
            {course.overview.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 0.1} className={styles.bodyText}>{p}</Reveal>
            ))}
            <Reveal delay={0.2} className={styles.splitWrap}>
              <div className={styles.splitHead}>
                <span>Learning approach</span>
                <span><b className={styles.splitPractical}>70% Practical</b> · <b>30% Theory</b></span>
              </div>
              <div className={styles.splitBar}>
                <motion.span
                  className={styles.splitFill}
                  initial={{ width: 0 }}
                  whileInView={{ width: '70%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                />
              </div>
            </Reveal>
          </div>
          <Journey />
        </div>

        {/* key details */}
        <motion.ul
          className={styles.detailGrid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger(0.06)}
        >
          {course.details.map(d => (
            <motion.li key={d.key} variants={fadeUp} className={styles.detailCard}>
              <span className={styles.detailIcon}>{detailIcons[d.key]}</span>
              <span className={styles.detailLabel}>{d.label}</span>
              <strong className={styles.detailValue}>{d.value}</strong>
            </motion.li>
          ))}
        </motion.ul>

        {/* learning format */}
        <Reveal className={styles.formatWrap}>
          <h3 className={styles.h3}>How you’ll learn</h3>
          <div className={styles.formatChips}>
            {course.learningFormat.map((f, i) => (
              <motion.span
                key={f.key}
                className={styles.formatChip}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, type: 'spring', stiffness: 260, damping: 20 }}
              >
                {formatIcons[f.key]} {f.title}
              </motion.span>
            ))}
          </div>
          <p className={styles.noteBox}><FiInfo /> {course.practiceNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
