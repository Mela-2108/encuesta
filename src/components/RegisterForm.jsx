const RegisterForm = () => (
  <form onSubmit={(e) => e.preventDefault()}>
    <div className="form-group">
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" name="name" type="text" />
    </div>

    <div className="form-group">
      <label htmlFor="register-email">Correo</label>
      <input
        id="register-email"
        name="email"
        type="email"
        aria-describedby="email-hint"
      />
      <p id="email-hint" className="hint">
        Usa tu correo institucional.
      </p>
    </div>

    <div className="form-group">
      <label htmlFor="register-career">Carrera</label>
      <input id="register-career" name="career" type="text" />
    </div>

    <button type="submit">Comenzar encuesta</button>
  </form>
);

export default RegisterForm;