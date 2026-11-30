import styles from "./ChoiceOption.module.css";

const ChoiceOption = ({ questionId, option }) => {
  const inputId = `q-${questionId}-${option.value}`;

  return (
    <div className={styles.option}>
      <input
        type="radio"
        id={inputId}
        name={`question-${questionId}`}
        value={option.value}
        className={styles.radio}
      />
      <label htmlFor={inputId} className={styles.label}>
        {option.label}
      </label>
    </div>
  );
};

export default ChoiceOption;