import styles from './SobreMim.module.css';
import minhaFoto from '../../assets/perfil_foto.png';
 
function SobreMim() {
    return (
        <div className={styles.conteudo}>
            <h1>Sobre mim</h1>
            <div className={styles.conteudoFlex}>
                <img
                    src={minhaFoto}
                    alt="Uma foto de Luan Fernandes"
                    className={styles.foto}
                />
                <div className={styles.paragrafo}>
                <p>
                    Aqui você encontrará informações sobre mim, minhas habilidades
                    em desenvolvimento, além de minha expertise em criação de arte e
                    design publicitário. Com uma abordagem criativa e técnica, uno conhecimento
                    em programação com senso estético apurado para desenvolver soluções visuais
                    impactantes e funcionais. Tenho experiência na criação de peças gráficas,
                    identidades visuais, layouts para web e redes sociais, sempre alinhando
                    o design à estratégia de comunicação. Além disso, você poderá conferir
                    alguns dos projetos que já desenvolvi, que refletem minha
                    versatilidade e compromisso com resultados de qualidade.
                    </p>
                </div>
            </div>
        </div>
    );
}
 
export default SobreMim;