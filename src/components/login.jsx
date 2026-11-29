import { useState } from "react";
import { iniciarSesion } from "../servicios/api";

function NavigatorLogin({ onlogin }) {
    // Estado del formulario
    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");

    // Estado para controlar los procesos
    const [error, setError] = useState("");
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
            <h2>Inicio de sesión</h2>

            {error && <p className="error-message">{error}</p>}

            <form onSubmit={manejarLogin}>
                <div className="form-group">
                    <label>Correo electrónico</label>
                    <input
                        type="email"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" disabled={cargando}>
                    {cargando ? "Validando..." : "Ingresar"}
                </button>
            </form>
        </div>
    );
}

export default NavigatorLogin;