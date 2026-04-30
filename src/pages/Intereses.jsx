import HeroSection from '../components/HeroSection';
import SectionCard from '../components/SectionCard';
import { INTERESTS } from '../data/constants';
import styles from '../styles/pages/Intereses.module.css';

const Intereses = () => {
  return (
    <div className={styles.intereses}>
      <HeroSection
        title="Intereses Profesionales"
        subtitle="La intersección entre astrofísica, ingeniería y análisis de datos"
      />

      <section className={styles.content}>
        <div className="container">
          <div className={styles.grid}>
            {INTERESTS.map((interest, index) => (
              <SectionCard
                key={index}
                title={interest.title}
                description={interest.description}
                icon={interest.icon}
                image={interest.image}
                credit={interest.credit}
                className={styles.interestCard}
              >
                <div className={styles.details}>
                  {interest.title === 'Ingeniera Asociada' && (
                    <ul>
                      <li>Desarrollo de software científico</li>
                      <li>Integración de sistemas complejos</li>
                      <li>Optimización de algoritmos</li>
                    </ul>
                  )}
                  {interest.title === 'Big Data Analyst' && (
                    <ul>
                      <li>Procesamiento de datos astronómicos</li>
                      <li>Análisis estadístico avanzado</li>
                      <li>Visualización de datos científicos</li>
                    </ul>
                  )}
                  {interest.title === 'Operadora GTM' && (
                    <ul>
                      <li>Gestión técnica de operaciones</li>
                      <li>Monitoreo de sistemas críticos</li>
                      <li>Resolución de problemas en tiempo real</li>
                    </ul>
                  )}
                </div>
              </SectionCard>
            ))}
          </div>

          <div className={styles.skills}>
            <h3>Habilidades Técnicas</h3>
            <div className={styles.skillCategories}>
              <div className={styles.skillCategory}>
                <h4>Programación</h4>
                <div className={styles.skillTags}>
                  <span>Python</span>
                  <span>JavaScript</span>
                  <span>R</span>
                  <span>SQL</span>
                </div>
              </div>
              <div className={styles.skillCategory}>
                <h4>Herramientas</h4>
                <div className={styles.skillTags}>
                  <span>Jupyter</span>
                  <span>Git</span>
                  <span>Docker</span>
                  <span>AWS</span>
                </div>
              </div>
              <div className={styles.skillCategory}>
                <h4>Astrofísica</h4>
                <div className={styles.skillTags}>
                  <span>Fermi Tools</span>
                  <span>HEASoft</span>
                  <span>PyAstronomy</span>
                  <span>astropy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Intereses;