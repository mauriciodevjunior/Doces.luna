import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logoContainer}>
        {/* imagem do public */}
        <img src="/luna.png" alt="Luna Logo" className={styles.logoImg} />
        <h2 className={styles.logoText}>Doces da Luna</h2>
      </div>

      <ul className={styles.menu}>
        <li><a href="#home">Início</a></li>
        <li><a href="#sobre">Sobre</a></li>
        <li><a href="#doces">Doces</a></li>
        <li><a href="#contato">Contato</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;