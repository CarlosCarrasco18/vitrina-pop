import styles from "./Footer.module.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p>
        © {year} Vitrina Pop · Proyecto de estudio de React, no es una tienda
        real.
      </p>
    </footer>
  );
};

export default Footer;
