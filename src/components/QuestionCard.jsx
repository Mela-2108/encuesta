const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

const QuestionCard = ({ question, number, total, children }) => (
  <fieldset
    className="question-card"
    aria-describedby={`question-${question.id}-progress`}
  >
    <legend>
      {question.text}
      {question.required ? " *" : ""}
    </legend>
    <p id={`question-${question.id}-progress`} className="progress-text">
      {formatProgress(number, total)}
    </p>
    <div className="options-list">{children}</div>
  </fieldset>
);

export default QuestionCard;