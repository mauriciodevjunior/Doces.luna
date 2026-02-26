import styles from "./Header.module.css";
import hero from "../../assets/images/hero.jpg";

function Header() {
  return (
    <header className={styles.header} id="home">
      <div className={styles.text}>
        <h1>Doces da Luna</h1>
        <p>Transformando momentos em memórias doces ✨</p>
        <a href="#doces" className={styles.btn}>Ver Doces</a>
      </div>
      <div className={styles.image}>
        <img src={hero} alt="Doces da Luna" />
      </div>
    </header>
  );
}

export default Header;