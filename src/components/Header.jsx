import { motion } from 'framer-motion';
import { FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { PROFILE } from '../data/constants';
import styles from '../styles/Header.module.css';

const Header = () => {
  return (
    <motion.header 
      className={styles.header}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className={styles.container}>
        <div className={styles.profile}>
          <motion.img 
            src={PROFILE.avatar} 
            alt={PROFILE.name}
            className={styles.avatar}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
          <div className={styles.info}>
            <h1 className={styles.name}>{PROFILE.name}</h1>
            <p className={styles.title}>{PROFILE.title}</p>
            <p className={styles.bio}>{PROFILE.bio}</p>
          </div>
        </div>
        
        <div className={styles.social}>
          <a href={PROFILE.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <FaLinkedin />
          </a>
          <a href={PROFILE.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <FaTwitter />
          </a>
          <a href={PROFILE.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <FaInstagram />
          </a>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;