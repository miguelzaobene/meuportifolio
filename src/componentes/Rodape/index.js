import styles from './Rodape.module.css';
 
 function Rodape() {
  return (
    <footer className={styles.rodapeContainer}>
      <div className={styles.content}>
        <p className={styles.description}>
        © 2025 - Miguel Da Cunha Benedito | Curso Dev Senai &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
 
export default Rodape;
 