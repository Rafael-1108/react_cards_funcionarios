import styles from './CardFuncionario.module.css';

function CardFuncionario({ nome='Não encontrado', cargo='Não possui cargo', dataAdmissao='Sem data de admissão' , foto='Foto não definida', }) {

    return (
        <>
            <div className={styles.card}>
                <img src={foto} className={styles.foto}></img>
                <h2 className={styles.nome}>{nome}</h2>
                <p className={styles.texto}>{cargo}</p>
                <p className={styles.texto}>Admitido em: {dataAdmissao}</p>
            </div>
        </>
    )
}

export default CardFuncionario