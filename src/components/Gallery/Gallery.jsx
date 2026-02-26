import styles from "./Gallery.module.css";
import doce1 from "../../assets/images/doce1.jpg";
import doce2 from "../../assets/images/doce2.jpg";
import doce3 from "../../assets/images/doce3.jpg";
import doce4 from "../../assets/images/doce4.jpg";
import doce5 from "../../assets/images/doce5.jpg";
import doce6 from "../../assets/images/doce6.jpg";

const doces = [doce1, doce2, doce3, doce4, doce5, doce6];

function Gallery() {
  return (
    <section className={styles.gallery} id="doces">
      <h2>Nossos Doces</h2>
      <div className={styles.grid}>
        {doces.map((doce, index) => (
          <div key={index} className={styles.card}>
            <img src={doce} alt={`Doce ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;