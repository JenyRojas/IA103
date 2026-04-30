import { motion } from 'framer-motion';
import styles from '../styles/Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      className={styles.footer}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.8 }}
    >
      <div className={styles.container}>
        <p className={styles.copyright}>
          © {currentYear} Jeny Rojas. Todos los derechos reservados.
        </p>
        <p className={styles.credits}>
          Diseñado con pasión por el universo | Imágenes de NASA, ESA y otros telescopios públicos
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;