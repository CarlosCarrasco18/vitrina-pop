import { useId } from "react";
import styles from "./CategoryFilter.module.css";

const CategoryFilter = ({ categories, value, onChange }) => {
  const selectId = useId();

  return (
    <div className={styles.filter}>
      <label className={styles.label} htmlFor={selectId}>
        Categoría
      </label>
      <select
        id={selectId}
        className={styles.select}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
