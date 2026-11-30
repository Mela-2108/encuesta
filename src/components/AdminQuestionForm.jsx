import styles from "./AdminQuestionForm.module.css";

const AdminQuestionForm = () => (
  <form onSubmit={(e) => e.preventDefault()}>
    <div className={styles.formGroup}>
      <label htmlFor="admin-question-text" className={styles.label}>
        Texto de la pregunta
      </label>
      <input
        id="admin-question-text"
        name="text"
        type="text"
        className={styles.input}
      />
    </div>

    <div className={styles.formGroup}>
      <label htmlFor="admin-question-type" className={styles.label}>
        Tipo
      </label>
      <select
        id="admin-question-type"
        name="type"
        className={styles.select}
      >
        <option value="single">Opción única</option>
        <option value="text">Texto libre</option>
      </select>
    </div>

    <div className={styles.formGroup}>
      <label htmlFor="admin-question-options" className={styles.label}>
        Opciones (una por línea)
      </label>
      <textarea
        id="admin-question-options"
        name="options"
        rows="3"
        className={styles.textarea}
      />
    </div>

    <div className={styles.checkboxGroup}>
      <input
        id="admin-question-required"
        name="required"
        type="checkbox"
        className={styles.checkbox}
      />
      <label htmlFor="admin-question-required" className={styles.checkboxLabel}>
        Obligatoria
      </label>
    </div>

    <button type="submit" className={styles.button}>
      Agregar pregunta
    </button>
  </form>
);

export default AdminQuestionForm;