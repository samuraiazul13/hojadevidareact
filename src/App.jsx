import { useState } from "react";

import Header from "./components/Header.jsx";
import FormularioDatos from "./components/FormularioDatos.jsx";
import Footer from "./components/Footer.jsx";
import FormularioAcademico from "./components/FormularioAcademico.jsx";
import FormularioExperiencia from "./components/FormularioExperiencia.jsx";
import VistaPrevia from "./components/VistaPrevia.jsx";
import Login from "./components/login.jsx";
import RegistrarUsuario from "./components/RegistrarUsuario.jsx";
import { apiRequest, cerrarSesion } from "./services/api.js";
import "./App.css";

function App() {
  // Estado de autenticación del usuario
  const [usuario, setusuario] = useState(() => {
    const guardado = localStorage.getItem("usuario");
    return guardado ? JSON.parse(guardado) : null;
  });

  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [paso, setPaso] = useState(1);

  const salir = () => {
    cerrarSesion();
    setusuario(null);
    setMostrarRegistro(false);
    setPaso(1);
  };

  const [persona, setPersona] = useState({
    foto: null,
    nombre: "",
    edad: "",
    ciudad: "",
    correo: "",
    programa: "",
    ficha: "",
    jornada: "Mañana",

    nivel: "",
    institucion: "",
    titulo: "",
    anio: "",
    cursos: [],

    experiencias: [],
  });

  const guardarhojadevida = async () => {
    try {
      const datosHV = await apiRequest("/api/registrohv", {
        method: "POST",
        body: JSON.stringify({
          nombre: persona.nombre,
          edad: persona.edad,
          ciudad: persona.ciudad,
          correo: persona.correo,
          fotografia: persona.foto ? persona.foto.name : null,
          programa: persona.programa,
          ficha: persona.ficha,
          jornada: persona.jornada,
        }),
      });

      if (!datosHV.id) {
        alert(datosHV.mensaje || "Error al registrar la hoja de vida");
        return;
      }

      const idHV = datosHV.id;

      await apiRequest(`/api/estudios/${idHV}/estudios`, {
        method: "POST",
        body: JSON.stringify({
          nivel: persona.nivel,
          institucion: persona.institucion,
          titulo: persona.titulo,
          anio_graduacion: persona.anio,
        }),
      });

      for (const curso of persona.cursos) {
        await apiRequest(`/api/CURSOS/${idHV}`, {
          method: "POST",
          body: JSON.stringify({
            nombre: curso,
          }),
        });
      }

      for (const experiencia of persona.experiencias) {
        const datosExperiencia = await apiRequest(
          `/api/EXPERIENCIAS/${idHV}/EXPERIENCIAS`,
          {
            method: "POST",
            body: JSON.stringify({
              empresa: experiencia.empresa,
              cargo: experiencia.cargo,
              tiempo: experiencia.tiempo,
              funciones: Array.isArray(experiencia.funciones)
                ? experiencia.funciones.join(", ")
                : experiencia.funciones,
            }),
          }
        );

        if (datosExperiencia.id_exp && Array.isArray(experiencia.habilidades)) {
          for (const habilidad of experiencia.habilidades) {
            await apiRequest(`/api/HABILIDADES/${datosExperiencia.id_exp}`, {
              method: "POST",
              body: JSON.stringify({
                nombre: habilidad,
              }),
            });
          }
        }
      }

      alert("Hoja de vida registrada correctamente");
      console.log("ID de la hoja de vida:", idHV);
    } catch (error) {
      console.log(error);
      alert(error.message || "No se pudo conectar con la API");
    }
  };

  return (
    <div className="contenedor">
      {!usuario ? (
        <div className="acceso-contenedor">
          {mostrarRegistro ? (
            <RegistrarUsuario
              onCambiarALogin={() => setMostrarRegistro(false)}
              onRegistroExitoso={(userData) => {
                if (userData?.rol === "aprendiz") {
                  setusuario(userData);
                } else {
                  setMostrarRegistro(false);
                }
              }}
            />
          ) : (
            <Login
              onlogin={setusuario}
              onCambiarARegistro={() => setMostrarRegistro(true)}
            />
          )}
        </div>
      ) : usuario.rol === "aprendiz" ? (
        <>
          <Header />
          <h3>Bienvenid@, {usuario.nombre}</h3>
          <button type="button" onClick={salir}>
            Cerrar sesión
          </button>

          {paso === 1 && (
            <FormularioDatos
              persona={persona}
              setPersona={setPersona}
              siguiente={() => setPaso(2)}
            />
          )}

          {paso === 2 && (
            <FormularioAcademico
              persona={persona}
              setPersona={setPersona}
              anterior={() => setPaso(1)}
              siguiente={() => setPaso(3)}
            />
          )}

          {paso === 3 && (
            <FormularioExperiencia
              persona={persona}
              setPersona={setPersona}
              anterior={() => setPaso(2)}
              vistaprevia={() => setPaso(4)}
            />
          )}

          {paso === 4 && (
            <VistaPrevia
              persona={persona}
              anterior={() => setPaso(3)}
              guardarhojadevida={guardarhojadevida}
            />
          )}

          <Footer />
        </>
      ) : (
        <div>
          <h3>Rol no autorizado o panel diferente</h3>
          <button type="button" onClick={salir}>
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
