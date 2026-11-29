const AdminQuestionForm = () => (
  <form onSubmit={(e) => e.preventDefault()}>
    <div className="form-group">
      <label htmlFor="admin-question-text">Texto de la pregunta</label>
      <input id="admin-question-text" name="text" type="text" />
    </div>

    <div className="form-group">
      <label htmlFor="admin-question-type">Tipo</label>
      <select id="admin-question-type" name="type">
        <option value="single">Opción única</option>
        <option value="text">Texto libre</option>
      </select>
    </div>

    <div className="form-group">
      <label htmlFor="admin-question-options">Opciones (una por línea)</label>
      <textarea id="admin-question-options" name="options" rows="3" />
    </div>

    <div className="checkbox-group">
      <input id="admin-question-required" name="required" type="checkbox" />
      <label htmlFor="admin-question-required">Obligatoria</label>
    </div>

    <button type="submit">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;