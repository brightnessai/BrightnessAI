import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhone } from 'react-icons/fi';
import { contact } from '../ui';
import styles from '../AICourse.module.css';

export const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'tools', label: 'Tools' },
  { id: 'projects', label: 'Projects' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'certification', label: 'Certification' },
  { id: 'careers', label: 'Careers' },
  { id: 'pricing', label: 'Fees' },
  { id: 'faq', label: 'FAQ' },
];

export default function SectionNav() {
  const [active, setActive] = useState(sections[0].id);
  const listRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // keep the active tab visible when the bar scrolls horizontally on mobile
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-id="${active}"]`);
    const list = listRef.current;
    if (el && list) {
      list.scrollTo({ left: el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' });
    }
  }, [active]);

  return (
    <div className={styles.secNav}>
      <div className={`container ${styles.secNavInner}`}>
        <nav aria-label="Page sections">
          <ul ref={listRef} className={styles.secNavList}>
            {sections.map(s => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  data-id={s.id}
                  className={`${styles.secNavLink} ${active === s.id ? styles.secNavActive : ''}`}
                  aria-current={active === s.id ? 'true' : undefined}
                >
                  {active === s.id && (
                    <motion.span layoutId="secnav-pill" className={styles.secNavPill} transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                  )}
                  <span className={styles.secNavText}>{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={contact.tel} className={styles.secNavCta}>
          <FiPhone /> Enroll
        </a>
      </div>
    </div>
  );
}
