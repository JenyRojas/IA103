import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import SectionCard from '../components/SectionCard';
import { DAILY_LIFE } from '../data/constants';
import styles from '../styles/pages/VidaCotidiana.module.css';

const VidaCotidiana = () => {
  return (
    <div className={styles.vidaCotidiana}>
      <HeroSection
        title="Vida Cotidiana"
        subtitle="Equilibrando la pasión por las estrellas con momentos terrenales"
      />

      <section className={styles.content}>
        <div className="container">
          <SectionCard
            title={DAILY_LIFE.title}
            description={DAILY_LIFE.description}
            className={styles.introCard}
          />

          <div className={styles.sections}>
            <div className={styles.hobbies}>
              <h3>Hobbies y Pasatiempos</h3>
              <div className={styles.hobbyGrid}>
                {DAILY_LIFE.sections.hobbies.map((hobby, index) => (
                  <motion.div 
                    key={index}
                    className={styles.hobbyItem}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <span className={styles.hobbyIcon}>
                      {index === 0 ? '📸' : index === 1 ? '📚' : index === 2 ? '🥾' : '💻'}
                    </span>
                    <span className={styles.hobbyText}>{hobby}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className={styles.travel}>
              <h3>Viajes Astronómicos</h3>
              <div className={styles.travelGrid}>
                {DAILY_LIFE.sections.travel.map((trip, index) => (
                  <SectionCard
                    key={index}
                    title={trip.place}
                    description={trip.description}
                    image={trip.image}
                    credit={trip.credit}
                    className={styles.travelCard}
                  />
                ))}
              </div>
            </div>

            <div className={styles.books}>
              <h3>Libros Recomendados</h3>
              <div className={styles.bookGrid}>
                {DAILY_LIFE.sections.books.map((book, index) => (
                  <motion.div 
                    key={index}
                    className={styles.bookItem}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <h4>{book.title}</h4>
                    <p className={styles.author}>por {book.author}</p>
                    <p className={styles.description}>{book.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className={styles.gallery}>
              <h3>Galería Personal</h3>
              <div className={styles.photoGrid}>
                {DAILY_LIFE.sections.gallery.map((photo, index) => (
                  <motion.div 
                    key={index}
                    className={styles.photoItem}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <img src={photo} alt={`Foto ${index + 1}`} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VidaCotidiana;