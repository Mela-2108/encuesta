const ChoiceOption = ({ questionId, option }) => {
  const inputId = `q-${questionId}-${option.value}`;

  return (
    <div className="choice-option">
      <input
        type="radio"
        id={inputId}
        name={`question-${questionId}`}
        value={option.value}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;