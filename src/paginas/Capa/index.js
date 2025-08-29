import Banner from '../../componentes/Banner';
import styles from './Capa.module.css';
 
 
 function Capa() {
  return (
    <div>
      <Banner/>
      <section className={styles.capaContainer}>
        <nav className={styles.navbar}>
        </nav>
        <div className={styles.content}>
        </div>
      </section>
    </div>
  );
}
 
export default Capa;
 