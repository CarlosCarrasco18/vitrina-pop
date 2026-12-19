import styles from "./Panel.module.css";

const Panel = ({ title, children }) => (
  <section className={styles.panel}>
    <h2 className={styles.title}>{title}</h2>
    {children}
  </section>
);

export default Panel;
