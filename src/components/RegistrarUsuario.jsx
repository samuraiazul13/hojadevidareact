import { useState } from "react";
import { registroUsuario } from "../services/api";

function NavigatorRegistro({ onRegistroExitoso, onCambiarALogin }) {
  // Estados del formulario
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");

  // Estados para controlar los procesos
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarRegistro = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (password !== confirmarPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setCargando(true);

    try {
      const respuesta = await registroUsuario({
        nombre: nombre.trim(),
        correo: correo.trim().toLowerCase(),
        password: password,
      });

      setExito(respuesta.mensaje || "Usuario registrado correctamente");
      setNombre("");
      setCorreo("");
      setPassword("");
      setConfirmarPassword("");

      if (onRegistroExitoso) {
        onRegistroExitoso(respuesta.usuario);
      }
    } catch (err) {
      setError(err.message || "Error al registrar el usuario");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Crear cuenta</h2>

        {error && <p className="error-message">{error}</p>}
        {exito && <p className="success-message">{exito}</p>}

        <form onSubmit={manejarRegistro}>
          <div className="form-group">
            <label>Nombre completo</label>
            <input
              type="text"
              placeholder="Tu nombre completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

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

          <div className="form-group">
            <label>Confirmar contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={confirmarPassword}
              onChange={(e) => setConfirmarPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-boton" disabled={cargando}>
            {cargando ? "Registrando..." : "Registrarse"}
          </button>

          {onCambiarALogin && (
            <button
              type="button"
              className="registro-boton"
              onClick={onCambiarALogin}
            >
              Volver a iniciar sesión
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default NavigatorRegistro;