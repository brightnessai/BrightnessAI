import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { SectionHead, Reveal } from '../ui';
import styles from '../AICourse.module.css';

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className={styles.section}>
      <div className={`container ${styles.faqWrap}`}>
        <SectionHead center label="FAQ" title="Questions?" accent="Answered." />
        <div className={styles.faqList}>
          {course.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04} className={`${styles.faq} ${isOpen ? styles.faqOpen : ''}`}>
                <button
                  className={styles.faqBtn}
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                >
                  <span>{f.q}</span>
                  <FiPlus className={styles.faqIcon} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className={styles.faqAnswer}>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
