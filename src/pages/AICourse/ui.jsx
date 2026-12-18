import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'framer-motion';
import config from '../../config/config';
import course from '../../data/courses/aiCreatorProgram';
import styles from './AICourse.module.css';

export const formatINR = n => `₹${n.toLocaleString('en-IN')}`;

export const contact = {
  tel: `tel:+91${config.contact.phone}`,
  phone: config.contact.phone.replace(/(\d{5})(\d{5})/, '$1 $2'),
  email: config.contact.email,
  mailto: `mailto:${config.contact.email}?subject=${encodeURIComponent(`Enrollment enquiry: ${course.title}`)}`,
  whatsapp: `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(`Hi BrightnessAI, I want to enroll in the ${course.title}.`)}`,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const stagger = (gap = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Fades children up when scrolled into view. */
export function Reveal({ as = 'div', children, className, delay = 0, ...rest }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={{
        hidden: fadeUp.hidden,
        show: { ...fadeUp.show, transition: { ...fadeUp.show.transition, delay } },
      }}
      {...rest}
    >
      {children}
    </M>
  );
}

export function SectionHead({ label, title, accent, subtitle, center = false }) {
  return (
    <motion.header
      className={`${styles.head} ${center ? styles.headCenter : ''}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={stagger(0.1)}
    >
      <motion.span variants={fadeUp} className={styles.eyebrow}>
        <span className={styles.eyebrowDot} />
        {label}
      </motion.span>
      <motion.h2 variants={fadeUp} className={styles.h2}>
        {title} {accent && <span className={styles.shine}>{accent}</span>}
      </motion.h2>
      {subtitle && <motion.p variants={fadeUp} className={styles.lead}>{subtitle}</motion.p>}
    </motion.header>
  );
}

/** Number that counts up from 0 when it enters the viewport. */
export function CountUp({ to, suffix = '', duration = 1.6, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: v => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      {val.toLocaleString('en-IN')}{suffix}
    </span>
  );
}
