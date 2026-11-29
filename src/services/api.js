//direccion del backend
const API_URL = "http://127.0.0.1:5000"
export const obtenerTokem = () =>{
    return localStorage.getItem("token");
};
export const apiResquest = async(endpoint,opciones = {})=>{
    token = obtenerToken();
    //crear los encabezados enviar informacion al servidor
    
    const heards = {
        ...opciones.heards
    };

    if(opciones.body){
    heards["Content-Type"] = "application/json";
    }

    if(token){
         headers["Autorization"] = `Bearer ${token}`;
    }

        //peticion a flask
    const respuesta = await fetch(`${API_URL}${endpoint}`, {
        ...opciones,
        headers
    });

    //Verrificar los errores en la conexion
    const datos = await respuesta.json();
    if (!respuesta.ok){
        throw new Error(datos.mensaje || "Error en la petición");
    };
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
        return apiResquest("/api/login",{
        method: "POST",
        body: JSON.stringify(datos)
        });

        localStorage.setItem("token", respuesta.token);
        localStorage.setItem("usuario", JSON.stringify(respuesta.usuario));

        return respuesta;
    };

    // Cerrar sesión
    export const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    };