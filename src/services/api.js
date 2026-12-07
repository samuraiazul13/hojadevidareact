// Dirección del backend
const API_URL = "http://127.0.0.1:5000";

export const obtenerToken = () => {
  return localStorage.getItem("token");
};

export const apiRequest = async (endpoint, opciones = {}) => {
  const token = obtenerToken();

  // Crear los encabezados para enviar información al servidor
  const headers = {
    ...opciones.headers,
  };

  if (opciones.body) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  // Petición a Flask
  const respuesta = await fetch(`${API_URL}${endpoint}`, {
    ...opciones,
    headers,
  });

  // Verificar los errores en la conexión o respuesta
  let datos = {};
  try {
    datos = await respuesta.json();
  } catch {
    datos = {};
  }

  if (!respuesta.ok) {
    throw new Error(datos.mensaje || "Error en la petición");
  }

  return datos;
};

// Registro de usuario
export const registroUsuario = (datos) => {
  return apiRequest("/api/registro-usuario", {
    method: "POST",
    body: JSON.stringify(datos),
  });
};

// Inicio de sesión
export const iniciarSesion = async (datos) => {
  const respuesta = await apiRequest("/api/login", {
    method: "POST",
    body: JSON.stringify(datos),
  });

  if (respuesta.token) {
    localStorage.setItem("token", respuesta.token);
  }
  if (respuesta.usuario) {
    localStorage.setItem("usuario", JSON.stringify(respuesta.usuario));
  }

  return respuesta;
};

// Cerrar sesión
export const cerrarSesion = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
};
