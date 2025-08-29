import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Menu.module.css';
 
const Menu = () => {
  return (
    <nav className={styles.menuContainer}>
      <ul className={styles.menuList}>
      <h3 className={styles.titule}><Link to="/">Meu Portifolio</Link></h3>
        <li className={styles.menuItem}><Link to="sobremim">Sobre Mim</Link></li>
        <li className={styles.menuItem}><Link to="projetos">Projetos</Link></li>
        <li className={styles.menuItem}><Link to="habilidades">Habilidades</Link></li>
      </ul>
    </nav>
  );
};
 
export default Menu;
 