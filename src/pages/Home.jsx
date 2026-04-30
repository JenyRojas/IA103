import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import SectionCard from '../components/SectionCard';
import { RESEARCH, OUTREACH, INTERESTS, DAILY_LIFE } from '../data/constants';
import styles from '../styles/pages/Home.module.css';

const Home = () => {
  return (
    <div className={styles.home}>
      {/* Hero Principal */}
      <HeroSection
        title="Bienvenido a mi Universo"
        subtitle="Explorando los misterios del cosmos y las maravillas de la tecnología"
        image="https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1200" // Placeholder
        credit="NASA/ESA"
        className={styles.mainHero}
      >
        <motion.div 
          className={styles.heroActions}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link to="/investigacion" className="btn">Explorar Investigación</Link>
          <Link to="/contacto" className="btn">Contactar</Link>
        </motion.div>
      </HeroSection>

      {/* Secciones principales */}
      <section className={styles.sections}>
        <div className="container">
          <motion.div 
            className={styles.sectionGrid}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Investigación */}
            <SectionCard
              title={RESEARCH.title}
              description={RESEARCH.description}
              image={RESEARCH.image}
              credit={RESEARCH.credit}
              stats={RESEARCH.stats}
              className={styles.sectionCard}
            >
              <Link to="/investigacion" className="btn">Ver Catálogo</Link>
            </SectionCard>

            {/* Divulgación */}
            <SectionCard
              title={OUTREACH.title}
              description={OUTREACH.description}
              image={OUTREACH.image}
              credit={OUTREACH.credit}
              className={styles.sectionCard}
            >
              <Link to="/divulgacion" className="btn">Ver Eventos</Link>
            </SectionCard>

            {/* Intereses */}
            <SectionCard
              title="Intereses Profesionales"
              description="Combinando astrofísica con ingeniería y análisis de datos"
              className={styles.sectionCard}
            >
              <div className={styles.interestsPreview}>
                {INTERESTS.slice(0, 3).map((interest, index) => (
                  <motion.div 
                    key={interest.title}
                    className={styles.interestItem}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <span className={styles.interestIcon}>{interest.icon}</span>
                    <span className={styles.interestTitle}>{interest.title}</span>
                  </motion.div>
                ))}
              </div>
              <Link to="/intereses" className="btn">Más información</Link>
            </SectionCard>

            {/* Vida Cotidiana */}
            <SectionCard
              title={DAILY_LIFE.title}
              description={DAILY_LIFE.description}
              className={styles.sectionCard}
            >
              <div className={styles.dailyPreview}>
                <div className={styles.hobbies}>
                  <h4>Hobbies</h4>
                  <ul>
                    {DAILY_LIFE.sections.hobbies.slice(0, 2).map((hobby, index) => (
                      <li key={index}>{hobby}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.travel}>
                  <h4>Viajes</h4>
                  <p>{DAILY_LIFE.sections.travel[0].place}</p>
                </div>
              </div>
              <Link to="/vida-cotidiana" className="btn">Descubrir más</Link>
            </SectionCard>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;