import styles from "./About.module.css";

function About() {
  return (
    <section className={styles.about} id="sobre">
      <h2>Sobre a Doces da Luna</h2>
      <p>
        A Doces da Luna nasceu do amor pela confeitaria artesanal.
        Cada doce é preparado com carinho e dedicação para transformar
        momentos simples em memórias inesquecíveis.
      </p>
    </section>
  );
}

export default About;