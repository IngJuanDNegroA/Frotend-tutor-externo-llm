import { getAuthHeaders } from "./getAuthHeaders";

// const API_URL = "http://18.210.28.214/api_tutor";
const API_URL = "http://localhost:3000"; // ajusta a tu backend

export const getConversacionesByUsuario = async (idusuario) => {
    const res = await fetch(
        `${API_URL}/conversaciones/usuario/mis-conversaciones`,
        {
            headers: getAuthHeaders(),
        }
    );

    if (!res.ok) {
        throw new Error("Error al obtener conversaciones");
    }

    return res.json();
};

export const createConversacion = async (payload) => {
    const res = await fetch(`${API_URL}/conversaciones`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        throw new Error("Error creando conversación");
    }

    return res.json();
};

export const createMensaje = async (payload) => {
    const res = await fetch(`${API_URL}/mensajes`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        throw new Error("Error creando mensaje");
    }

    return res.json();
};

export const getMensajesByConversacion = async (idconversacion) => {
    const res = await fetch(
        `${API_URL}/mensajes/conversacion/${idconversacion}`,
        {
            headers: getAuthHeaders(),
        }
    );

    if (!res.ok) {
        throw new Error("Error cargando mensajes");
    }

    return res.json();
};