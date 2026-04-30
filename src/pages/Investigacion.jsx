import HeroSection from '../components/HeroSection';
import SectionCard from '../components/SectionCard';
import { RESEARCH } from '../data/constants';
import styles from '../styles/pages/Investigacion.module.css';

const Investigacion = () => {
  return (
    <div className={styles.investigacion}>
      <HeroSection
        title="Investigación en Astrofísica"
        subtitle="Explorando los fenómenos más extremos del universo"
        image={RESEARCH.image}
        credit={RESEARCH.credit}
      />

      <section className={styles.content}>
        <div className="container">
          <SectionCard
            title="Catálogo de GRBs"
            description={RESEARCH.description}
            stats={RESEARCH.stats}
            className={styles.mainCard}
          >
            <div className={styles.details}>
              <h3>Metodología</h3>
              <ul>
                <li>Análisis espectral de rayos gamma</li>
                <li>Estudio de curvas de luz temporales</li>
                <li>Correlación con observaciones multi-longitud de onda</li>
                <li>Desarrollo de algoritmos de clasificación automática</li>
              </ul>

              <h3>Resultados Principales</h3>
              <ul>
                <li>Identificación de patrones en la evolución temporal</li>
                <li>Clasificación de tipos de estallidos</li>
                <li>Contribuciones a la comprensión de la física de GRBs</li>
              </ul>
            </div>
          </SectionCard>

          <div className={styles.related}>
            <h3>Trabajos Relacionados</h3>
            <div className={styles.papers}>
              <div className={styles.paper}>
                <h4>"Spectral Analysis of Fermi GRBs"</h4>
                <p>Publicado en Journal of Astrophysics</p>
                <span className={styles.year}>2023</span>
              </div>
              <div className={styles.paper}>
                <h4>"Temporal Evolution Patterns in GRBs"</h4>
                <p>Presentado en IAU Symposium</p>
                <span className={styles.year}>2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Investigacion;