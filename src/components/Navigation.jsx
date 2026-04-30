import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NAVIGATION } from '../data/constants';
import styles from '../styles/Navigation.module.css';

const Navigation = () => {
  const location = useLocation();

  return (
    <motion.nav 
      className={styles.nav}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className={styles.container}>
        <ul className={styles.navList}>
          {NAVIGATION.map((item, index) => (
            <motion.li 
              key={item.path}
              className={styles.navItem}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Link 
                to={item.path} 
                className={`${styles.navLink} ${location.pathname === item.path ? styles.active : ''}`}
              >
                <span className={styles.icon}>{item.icon}</span>
                <span className={styles.label}>{item.label}</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navigation;