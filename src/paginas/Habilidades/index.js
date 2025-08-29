import React from 'react';
import styles from './Habilidades.module.css';
import canva from '../../assets/logo_canva.png'
import Mark from '../../assets/logo_marketing.png'
import orga from '../../assets/logo_organico.png'
import pago from '../../assets/logo_pago.png'
import pit from '../../assets/logo_pitch.png'
import Social from '../../assets/logo_ social.png'
 
function Habilidades() {
    return ( 
        <section className={styles.tecnologias}>
            <h2>Habilidades que eu domino</h2>
            <div className={styles.listaDeCards}>
             
                <div className={styles.card}>
                    <div className={styles.icone}>
                       
                    </div>
                    <img
                        className={styles.imagem}
                        src={canva}
                        alt="Canva"
                    />
                    <h3>Canva</h3>
                    <p>Criação de artes visuais e materiais gráficos de forma prática e criativa.</p>
                </div>
 
             
                <div className={styles.card}>
                    <div className={styles.icone}>
 
                    </div>
                    <img
                        className={styles.imagem}
                        src={Mark}
                        alt="Markting"
                    />
                    <h3>Marketing</h3>
                    <p>Estratégias para promover marcas, produtos e serviços, gerando conexão e resultados.</p>
                </div>
 
   
                <div className={styles.card}>
                    <div className={styles.icone}>
 
                    </div>
                    <img
                        className={styles.imagem}
                        src={orga}
                        alt="Trafego Organico"
                    />
                    <h3>Trafego Orgânico</h3>
                    <p>Atração de visitantes de forma natural por meio de conteúdo relevante e otimização.</p>
                </div>
 
   
                <div className={styles.card}>
                    <div className={styles.icone}>
 
                    </div>
                    <img
                        className={styles.imagem}
                        src={pago}
                        alt="Trafego Pago"
                    />
                    <h3>Trafego Pago</h3>
                    <p>Geração de visitantes e conversões por meio de anúncios segmentados e campanhas patrocinadas.</p>
                </div>
 
       
                <div className={styles.card}>
                    <div className={styles.icone}>
                   
                    </div>
                       <img
                        className={styles.imagem}
                        src={pit}
                        alt="Vídeos Pitch"
                    />
                    <h3>Vídeos Pitch</h3>
                    <p>Produção de apresentações curtas e 
                        impactantes para divulgar ideias, produtos ou serviços de forma clara e envolvente.</p>
                </div>
 
 
                <div className={styles.card}>
                    <div className={styles.icone}>
 
                    </div>
                       <img
                        className={styles.imagem}
                        src={Social}
                        alt="Domínio de Rede Social"
                    />
                    <h3>Domínio de Rede Social</h3>
                    <p>Gestão estratégica de perfis e criação de conteúdos para engajar, 
                        fortalecer marcas e ampliar alcance digital.</p>
                </div>
            </div>
        </section>
    );
}

export default Habilidades