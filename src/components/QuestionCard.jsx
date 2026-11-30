import styles from "./QuestionCard.module.css";

const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

const QuestionCard = ({ question, number, total, children }) => (
  <fieldset
    className={styles.card}
    aria-describedby={`question-${question.id}-progress`}
  >
    <legend className={styles.legend}>
      {question.text}
      {question.required ? " *" : ""}
    </legend>
    <p id={`question-${question.id}-progress`} className={styles.progressText}>
      {formatProgress(number, total)}
    </p>
    <div className={styles.optionsList}>{children}</div>
  </fieldset>
);

export default QuestionCard;