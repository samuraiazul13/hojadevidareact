import { useState } from "react";
import { iniciarSesion } from "../services/api";

function NavigatorLogin({ onlogin, onCambiarARegistro }) {
    // Estado del formulario
    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // Estado para controlar los procesos
    const [cargando, setCargando] = useState(false);

    const manejarLogin = async (e) => {
        e.preventDefault();
        setError("");
        setCargando(true);

        try {
            // Enviar los datos a Flask
            const respuesta = await iniciarSesion({
                correo: correo.trim().toLowerCase(),
                password: password
            });
            onlogin(respuesta.usuario);
        } catch (err) {
            setError(err.message || "Error al iniciar sesión");
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
            <h2>Inicio de sesión</h2>

            <form onSubmit={manejarLogin}>
                <div className="form-group">
                <label>Correo electrónico</label>
                <input
                        type="email"
                        placeholder="correo@gmail.com"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        required/>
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

                <button type="submit" className="login-boton">Ingresar
                </button>

                {onCambiarARegistro && (
                    <button type="button" className="registro-boton" onClick={onCambiarARegistro}>
                        Registrarse
                    </button>
                )}
            </form>
            </div>
        </div>
    );
}

export default NavigatorLogin;