import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiCheckCircle, FiTarget } from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { SectionHead } from '../ui';
import styles from '../AICourse.module.css';

function WeekItem({ mod, open, onToggle, color }) {
  const id = `week-${mod.week}`;
  return (
    <div className={`${styles.week} ${open ? styles.weekOpen : ''}`} style={{ '--c': color }}>
      <button className={styles.weekBtn} onClick={onToggle} aria-expanded={open} aria-controls={id}>
        <span className={styles.weekNum}>W{mod.week}</span>
        <span className={styles.weekTitle}>{mod.title}</span>
        <span className={styles.weekCount}>{mod.topics.length} topics</span>
        <FiPlus className={styles.weekIcon} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={styles.weekBodyWrap}
          >
            <ul className={styles.weekBody}>
              {mod.topics.map((t, i) => (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                >
                  <FiCheckCircle /> {t}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Curriculum() {
  const [monthIdx, setMonthIdx] = useState(0);
  const [openWeek, setOpenWeek] = useState(1);
  const month = course.months[monthIdx];

  const selectMonth = i => {
    setMonthIdx(i);
    setOpenWeek(course.months[i].modules[0].week);
  };

  return (
    <section id="curriculum" className={`${styles.section} ${styles.sectionAlt}`}>
      <div className="container">
        <SectionHead
          center
          label="Modules & Curriculum"
          title="12 weeks."
          accent="3 superpowers."
          subtitle="Every week builds on the last. Create visuals, produce videos, then put them to work selling real products."
        />

        {/* 12-week timeline */}
        <div className={styles.timeline} role="tablist" aria-label="Select month">
          {course.months.map((m, i) => (
            <button
              key={m.id}
              role="tab"
              aria-selected={monthIdx === i}
              className={`${styles.tlMonth} ${monthIdx === i ? styles.tlActive : ''}`}
              style={{ '--c': m.color }}
              onClick={() => selectMonth(i)}
            >
              {monthIdx === i && (
                <motion.span layoutId="month-pill" className={styles.tlPill} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span className={styles.tlText}>
                <span className={styles.tlLabel}>{m.label}</span>
                <span className={styles.tlShort}>{m.short}</span>
              </span>
              <span className={styles.tlDots} aria-hidden="true">
                {m.modules.map(w => <span key={w.week} />)}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={month.id}
            className={styles.monthPanel}
            style={{ '--c': month.color }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.monthMain}>
              <span className={styles.monthTag}>{month.label} · {month.weeks}</span>
              <h3 className={styles.monthTitle}>{month.title}</h3>
              <p className={styles.monthDesc}>{month.description}</p>
              <div className={styles.weeks}>
                {month.modules.map(mod => (
                  <WeekItem
                    key={mod.week}
                    mod={mod}
                    color={month.color}
                    open={openWeek === mod.week}
                    onToggle={() => setOpenWeek(openWeek === mod.week ? null : mod.week)}
                  />
                ))}
              </div>
            </div>

            <aside className={styles.outcomes}>
              <div className={styles.outcomesHead}>
                <FiTarget /> {month.label} Practical Outcomes
              </div>
              <ul>
                {month.outcomes.map((o, i) => (
                  <motion.li
                    key={o.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.07 }}
                  >
                    <span className={styles.outcomeCount}>{o.count ?? <FiCheckCircle />}</span>
                    <span>{o.label}</span>
                  </motion.li>
                ))}
              </ul>
            </aside>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
