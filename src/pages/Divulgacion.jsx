import HeroSection from '../components/HeroSection';
import SectionCard from '../components/SectionCard';
import { OUTREACH } from '../data/constants';
import styles from '../styles/pages/Divulgacion.module.css';

const Divulgacion = () => {
  return (
    <div className={styles.divulgacion}>
      <HeroSection
        title="Divulgación Científica"
        subtitle="Compartiendo la maravilla del universo con todos"
        image={OUTREACH.image}
        credit={OUTREACH.credit}
      />

      <section className={styles.content}>
        <div className="container">
          <div className={styles.intro}>
            <p>
              La divulgación científica es una parte fundamental de mi trabajo. 
              Creo que la ciencia debe ser accesible a todos, y me esfuerzo por 
              comunicar conceptos complejos de manera clara y atractiva.
            </p>
          </div>

          <div className={styles.events}>
            <h3>Eventos Recientes</h3>
            {OUTREACH.events.map((event, index) => (
              <SectionCard
                key={index}
                title={event.title}
                description={event.description}
                className={styles.eventCard}
              >
                <div className={styles.eventDetails}>
                  <span className={styles.date}>📅 {event.date}</span>
                  <span className={styles.location}>📍 {event.location}</span>
                </div>
              </SectionCard>
            ))}
          </div>

          <div className={styles.activities}>
            <h3>Actividades de Divulgación</h3>
            <div className={styles.activityGrid}>
              <div className={styles.activity}>
                <h4>Charlas Públicas</h4>
                <p>Presentaciones sobre astrofísica en universidades y centros culturales</p>
              </div>
              <div className={styles.activity}>
                <h4>Talleres Educativos</h4>
                <p>Sesiones prácticas para estudiantes de secundaria y universidad</p>
              </div>
              <div className={styles.activity}>
                <h4>Contenido Digital</h4>
                <p>Artículos, videos y redes sociales para compartir ciencia</p>
              </div>
              <div className={styles.activity}>
                <h4>Observación Astronómica</h4>
                <p>Noches de estrellas y uso de telescopios para el público general</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Divulgacion;