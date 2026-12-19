import styles from "./StockFilter.module.css";

const StockFilter = ({ options, value, onChange }) => (
  <fieldset className={styles.filter}>
    <legend className={styles.legend}>Mostrar</legend>
    {Object.entries(options).map(([key, option]) => (
      <button
        key={key}
        type="button"
        className={styles.button}
        aria-pressed={value === key}
        onClick={() => onChange(key)}
      >
        {option.label}
      </button>
    ))}
  </fieldset>
);

export default StockFilter;
