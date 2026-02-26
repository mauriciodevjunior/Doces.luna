import styles from "./Footer.module.css";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className={styles.footer} id="contato">
      <h2>Doces da Luna</h2>
      <p>Transformando momentos em memórias doces ✨</p>

      <div className={styles.social}>
        <a
          href="https://wa.me/5547992671314?text=Olá!%20Gostaria%20de%20fazer%20um%20pedido%20🍰"
          target="_blank"
          rel="noreferrer"
        >
          <FaWhatsapp />
        </a>

        <a
          href="https://www.instagram.com/doces.lunaa/"
          target="_blank"
          rel="noreferrer"
        >
          <FaInstagram />
        </a>
      </div>

      <span>© 2026 Doces da Luna</span>
    </footer>
  );
}

export default Footer;