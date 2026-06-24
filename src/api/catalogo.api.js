
import { getAuthHeaders } from "./getAuthHeaders";
// const API_URL = "http://18.210.28.214/api_tutor";

const API_URL = "http://localhost:3000"; // ajusta a tu backend

export const getAsignaturas = async () => {
    const res = await fetch(`${API_URL}/asignaturas`, {
        headers: getAuthHeaders(),
    });

    if (!res.ok) throw new Error("Error cargando asignaturas");

    return res.json();
};

export const getTemasByAsignatura = async (idasignatura) => {
    const res = await fetch(
        `${API_URL}/temas/asignatura/${idasignatura}`
    , {
        headers: getAuthHeaders(),
    });

    if (!res.ok) throw new Error("Error cargando temas");

    return res.json();
};