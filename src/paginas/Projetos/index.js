import React from 'react';
import styles from './Projetos.module.css';
import fr from '../../assets/logo_fr.png';
import otalive from '../../assets/logo_otalive.png';
import marking from '../../assets/logo_marking.png';
import frango from '../../assets/logo_frangaria.png';
import dany from '../../assets/logo_dany.png';
import mimo from '../../assets/logo_mimo.png';
 
function Projetos() {
    return (
<section className={styles.tecnologias}>
  <h2>Projetos</h2>
  <div className={styles.listaDeCards}>

    <div className={styles.card}>
      <div className={styles.icone}></div>
       <img
        className={styles.imagem}
        src={fr}
        alt="FR MODA SOCIAL"
      />
      <h3>FR Moda Social</h3>
      <p>Gestão de tráfego, criação de artes, marketing, gestão das redes sociais, tráfego pago e orgânico.</p>
    </div>

    <div className={styles.card}>
      <div className={styles.icone}></div>
             <img
        className={styles.imagem}
        src={dany}
        alt="Dany Modas"
      />
      <h3>Dany Modas</h3>
      <p>Gestão de tráfego, criação de artes, marketing, gestão das redes sociais, tráfego pago e orgânico.</p>
    </div>

    <div className={styles.card}>
      <div className={styles.icone}></div>
             <img
        className={styles.imagem}
        src={frango}
        alt="La Frangaria"
      />
      <h3>La Frangaria</h3>
      <p>Gestão de tráfego, criação de artes, marketing, gestão das redes sociais, tráfego pago e orgânico.</p>
    </div>

    <div className={styles.card}>
      <div className={styles.icone}></div>
      <img
        className={styles.imagem}
        src={mimo}
        alt="Floricultura Mimo"
      />
      <h3>Mimo Floricultura</h3>
      <p>Gestão de tráfego, criação de artes, marketing, gestão das redes sociais, tráfego pago e orgânico.</p>
    </div>

    <div className={styles.card}>
      <div className={styles.icone}></div>
             <img
        className={styles.imagem}
        src={marking}
        alt="Marking Store"
      />
      <h3>Marking Store</h3>
      <p>Gestão de tráfego, criação de artes, marketing, gestão das redes sociais, tráfego pago e orgânico.</p>
    </div>

    <div className={styles.card}>
      <div className={styles.icone}></div>
             <img
        className={styles.imagem}
        src={otalive}
        alt="Otalivi"
      />
      <h3>OTALIVI</h3>
      <p>Gestão de tráfego, criação de artes, marketing, gestão das redes sociais, tráfego pago e orgânico.</p>
    </div>

  </div>
</section>
    );
}
 
export default Projetos;
 