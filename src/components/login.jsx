import { useState } from "react";
import { iniciarSesion } from "../services/api";

function Login({ onlogin, onCambiarARegistro }) {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarLogin = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);

    try {
      const correoNormalizado = correo.trim().toLowerCase();
      if (!correoNormalizado || !password) {
        setError("Ingresa tu correo y contraseña");
        return;
      }

      const respuesta = await iniciarSesion({
        correo: correoNormalizado,
        password,
      });

      const usuarioRecibido = respuesta?.usuario || respuesta?.user;
      if (!usuarioRecibido) {
        setError(respuesta?.mensaje || "No se recibieron los datos del usuario");
        return;
      }

      if (onlogin) {
        onlogin(usuarioRecibido);
      }
    } catch (err) {
      setError(err?.message || "Error al iniciar sesión");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Inicio de sesión</h2>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={manejarLogin}>
          <div className="form-group">
            <label>Correo electrónico</label>
            <input
              type="email"
              placeholder="correo@gmail.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-boton" disabled={cargando}>
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>

          {onCambiarARegistro && (
            <button
              type="button"
              className="registro-boton"
              onClick={onCambiarARegistro}
            >
              Registrarse
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;