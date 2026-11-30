import styles from "./RegisterForm.module.css";

const RegisterForm = () => (
  <form onSubmit={(e) => e.preventDefault()}>
    <div className={styles.formGroup}>
      <label htmlFor="register-name" className={styles.label}>
        Nombre
      </label>
      <input
        id="register-name"
        name="name"
        type="text"
        className={styles.input}
      />
    </div>

    <div className={styles.formGroup}>
      <label htmlFor="register-email" className={styles.label}>
        Correo
      </label>
      <input
        id="register-email"
        name="email"
        type="email"
        aria-describedby="email-hint"
        className={styles.input}
      />
      <p id="email-hint" className={styles.hint}>
        Usa tu correo institucional.
      </p>
    </div>

    <div className={styles.formGroup}>
      <label htmlFor="register-career" className={styles.label}>
        Carrera
      </label>
      <input
        id="register-career"
        name="career"
        type="text"
        className={styles.input}
      />
    </div>

    <button type="submit" className={styles.button}>
      Comenzar encuesta
    </button>
  </form>
);

export default RegisterForm;