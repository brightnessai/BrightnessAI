import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import { FiMenu, FiX, FiPhone, FiChevronDown, FiArrowRight, FiBookOpen } from 'react-icons/fi';
import config from '../../config/config';
import courses from '../../data/courses';
import styles from './Navbar.module.css';

const BASE = import.meta.env.BASE_URL;

const navLinks = [
  { label: 'Home', to: 'hero' },
  { label: 'Services', to: 'services' },
  { label: 'Packages', to: 'packages' },
  { label: 'Courses', courses: true },
  { label: 'Portfolio', to: 'portfolio' },
  { label: 'Reviews', to: 'testimonials' },
  { label: 'Videos', to: 'youtube' },
  { label: 'Contact', to: 'footer' },
];

function CoursesMenu({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const openedByHover = useRef(false);
  // Hover-to-open only in the desktop bar; the mobile menu is tap-only.
  const hoverMode = () => window.matchMedia('(hover: hover) and (min-width: 1141px)').matches;

  useEffect(() => {
    if (!open) return;
    const onDown = e => { if (!wrapRef.current?.contains(e.target)) setOpen(false); };
    const onKey = e => {
      if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className={styles.dropWrap}
      onMouseEnter={() => { if (hoverMode()) { openedByHover.current = true; setOpen(true); } }}
      onMouseLeave={() => { if (hoverMode()) { openedByHover.current = false; setOpen(false); } }}
    >
      <button
        ref={btnRef}
        type="button"
        className={`${styles.link} ${styles.dropBtn}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => {
          // a click right after hover-open shouldn't immediately close it
          if (openedByHover.current) { openedByHover.current = false; setOpen(true); return; }
          setOpen(o => !o);
        }}
      >
        Courses <FiChevronDown className={`${styles.chev} ${open ? styles.chevOpen : ''}`} />
      </button>
      <div className={`${styles.dropdown} ${open ? styles.dropOpen : ''}`}>
        <div className={styles.dropHead}>Professional Programs</div>
        {courses.map(c => (
          <a key={c.href} href={c.href} className={styles.courseItem} onClick={onNavigate}>
            <span className={styles.courseIcon}><FiBookOpen /></span>
            <span className={styles.courseText}>
              <span className={styles.courseTitle}>
                {c.title}
                {c.badge && <span className={styles.badge}>{c.badge}</span>}
              </span>
              <span className={styles.courseMeta}>{c.meta}</span>
            </span>
            <FiArrowRight className={styles.courseArrow} />
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Navbar({ page = 'home' }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const isHome = page === 'home';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href={BASE} className={styles.logo}>
          {imgError ? (
            <span className={styles.logoText}>
              <span className={styles.logoB}>B</span>rightness<span className={styles.logoAI}>AI</span>
            </span>
          ) : (
            <img
              src={config.company.logo}
              alt="BrightnessAI"
              height={40}
              onError={() => setImgError(true)}
            />
          )}
        </a>

        <ul className={`${styles.links} ${open ? styles.open : ''}`}>
          {navLinks.map(l => (
            <li key={l.label}>
              {l.courses ? (
                <CoursesMenu onNavigate={close} />
              ) : isHome ? (
                <Link
                  to={l.to} smooth spy offset={-80} duration={500}
                  className={styles.link}
                  onClick={close}
                >
                  {l.label}
                </Link>
              ) : (
                <a href={`${BASE}#${l.to}`} className={styles.link} onClick={close}>
                  {l.label}
                </a>
              )}
            </li>
          ))}
          <li>
            <a
              href={`https://wa.me/${config.contact.whatsapp}`}
              target="_blank" rel="noopener noreferrer"
              className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.9rem' }}
            >
              <FiPhone /> Get Free Consultation
            </a>
          </li>
        </ul>

        <button className={styles.hamburger} onClick={() => setOpen(!open)} aria-label="menu" aria-expanded={open}>
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
    </nav>
  );
}
