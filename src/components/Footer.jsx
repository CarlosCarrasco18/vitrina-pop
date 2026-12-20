import styles from "./Footer.module.css";

const Footer = ({ members }) => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p className={styles.label}>Hecho por:</p>
      <ul className={styles.members}>
        {members.map((member) => (
          <li key={member}>{member}</li>
        ))}
      </ul>
      <p>
        © {year} Vitrina Pop · Proyecto de estudio de React, no es una tienda
        real.
      </p>
    </footer>
  );
};

export default Footer;
