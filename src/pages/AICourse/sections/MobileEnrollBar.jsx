import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPhone, FiMail } from 'react-icons/fi';
import course from '../../../data/courses/aiCreatorProgram';
import { contact, formatINR } from '../ui';
import styles from '../AICourse.module.css';

/** Sticky bottom bar on small screens; appears after the hero. */
export default function MobileEnrollBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={styles.mobileBar}
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <div className={styles.mobileBarPrice}>
            <strong>{formatINR(course.pricing.discounted)}</strong>
            <s>{formatINR(course.pricing.original)}</s>
          </div>
          <a href={contact.mailto} className={styles.mobileBarMail} aria-label="Email us"><FiMail /></a>
          <a href={contact.tel} className={styles.mobileBarCall}><FiPhone /> Call Now</a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
