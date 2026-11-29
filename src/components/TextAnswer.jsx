const TextAnswer = ({ questionId }) => {
  const textareaId = `answer-${questionId}`;

  return (
    <div className="form-group">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea id={textareaId} name={textareaId} rows="3" />
    </div>
  );
};

export default TextAnswer;