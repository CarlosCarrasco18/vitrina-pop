import { useId } from "react";
import styles from "./Panel.module.css";

const Panel = ({ title, children }) => {
  const titleId = useId();

  return (
    <section className={styles.panel} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Panel;
