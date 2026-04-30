import HeroSection from '../components/HeroSection';
import ContactForm from '../components/ContactForm';
import { PROFILE } from '../data/constants';
import styles from '../styles/pages/Contacto.module.css';

const Contacto = () => {
  return (
    <div className={styles.contacto}>
      <HeroSection
        title="Contacto"
        subtitle="¿Quieres charlar sobre astrofísica, tecnología o simplemente saludar?"
      />

      <section className={styles.content}>
        <div className="container">
          <div className={styles.contactGrid}>
            <div className={styles.info}>
              <h3>Información de Contacto</h3>
              <div className={styles.contactDetails}>
                <p><strong>Email:</strong> {PROFILE.email}</p>
                <p><strong>Profesión:</strong> {PROFILE.title}</p>
              </div>

              <div className={styles.availability}>
                <h4>Disponibilidad</h4>
                <p>
                  Estoy disponible para colaboraciones en proyectos de astrofísica, 
                  charlas de divulgación, o consultas sobre análisis de datos científicos.
                </p>
                <p>
                  También me interesa conectar con personas apasionadas por la ciencia 
                  y la tecnología.
                </p>
              </div>
            </div>

            <div className={styles.form}>
              <h3>Envíame un mensaje</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacto;