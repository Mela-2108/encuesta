import styles from "./TextAnswer.module.css";

const TextAnswer = ({ questionId }) => {
  const textareaId = `answer-${questionId}`;

  return (
    <div className={styles.formGroup}>
      <label htmlFor={textareaId} className={styles.label}>
        Tu respuesta
      </label>
      <textarea
        id={textareaId}
        name={textareaId}
        rows="3"
        className={styles.textarea}
      />
    </div>
  );
};

export default TextAnswer;