import { useEffect, useState } from "react";
import styles from "./SaveCart.module.css";

const SaveCart = ({ onSave }) => {
  const [secondsSinceSave, setSecondsSinceSave] = useState(null);
  const hasSaved = secondsSinceSave !== null;

  useEffect(() => {
    if (!hasSaved) {
      return;
    }
    const intervalId = setInterval(() => {
      setSecondsSinceSave((seconds) => seconds + 1);
    }, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, [hasSaved]);

  const handleSave = () => {
    onSave();
    setSecondsSinceSave(0);
  };

  return (
    <div className={styles.save}>
      <button type="button" className={styles.button} onClick={handleSave}>
        Guardar mi carrito
      </button>
      <p className={styles.message} aria-live="polite">
        {hasSaved ? "Carrito guardado en este navegador." : ""}
      </p>
      {hasSaved && (
        <p className={styles.time}>Guardado hace {secondsSinceSave} s.</p>
      )}
    </div>
  );
};

export default SaveCart;
