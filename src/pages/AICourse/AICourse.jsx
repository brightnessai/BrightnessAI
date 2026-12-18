import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import CourseHero from './sections/CourseHero';
import StatsBand from './sections/StatsBand';
import SectionNav from './sections/SectionNav';
import Overview from './sections/Overview';
import Curriculum from './sections/Curriculum';
import AlmondAI from './sections/AlmondAI';
import Tools from './sections/Tools';
import Projects from './sections/Projects';
import Schedule from './sections/Schedule';
import Certification from './sections/Certification';
import Careers from './sections/Careers';
import Pricing from './sections/Pricing';
import FAQ from './sections/FAQ';
import MobileEnrollBar from './sections/MobileEnrollBar';
import styles from './AICourse.module.css';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div className={styles.progress} style={{ scaleX }} aria-hidden="true" />;
}

export default function AICourse() {
  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.page}>
        <ScrollProgress />
        <Navbar page="course" />
        <main>
          <CourseHero />
          <StatsBand />
          <SectionNav />
          <Overview />
          <Curriculum />
          <AlmondAI />
          <Tools />
          <Projects />
          <Schedule />
          <Certification />
          <Careers />
          <Pricing />
          <FAQ />
        </main>
        <Footer />
        <MobileEnrollBar />
      </div>
    </MotionConfig>
  );
}
