import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from '../styles/SectionCard.module.css';

const SectionCard = ({ title, description, image, credit, icon, stats, className = '', children }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div 
      ref={ref}
      className={`${styles.card} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      {image && (
        <div className={styles.imageContainer}>
          <img src={image} alt={title} className={styles.image} />
          {credit && <p className={styles.imageCredit}>Crédito: {credit}</p>}
        </div>
      )}
      
      <div className={styles.content}>
        {icon && <div className={styles.icon}>{icon}</div>}
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        
        {stats && (
          <div className={styles.stats}>
            {Object.entries(stats).map(([key, value]) => (
              <div key={key} className={styles.stat}>
                <span className={styles.statValue}>{value}</span>
                <span className={styles.statLabel}>{key}</span>
              </div>
            ))}
          </div>
        )}
        
        {children}
      </div>
    </motion.div>
  );
};

export default SectionCard;