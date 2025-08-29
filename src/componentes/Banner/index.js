import styles from './Banner.module.css';
 
 function Banner() {
  return (
    <section className={styles.bannerContainer}>
      <div className={styles.contentWrapper}>
        <h1 className={styles.title}>Bem-vindo ao Meu Portfólio</h1>
        <p className={styles.subtitle}>
        Aqui você encontra um pouco sobre mim, minhas habilidades em desenvolvimento, design publicitário e criação de arte, além de alguns dos projetos que já realizei.
        </p>
        <div className={styles.buttonsContainer}>
          <a href="sobremim" className={styles.primaryButton}>Sobre Mim</a>
        </div>
      </div>
    </section>
  );
}
 
export default Banner;