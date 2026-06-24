const API_URL = "http://localhost:3000/"; // ajusta a tu backend


// const API_URL = "http://18.210.28.214/api_tutor/"; // ajusta a tu backend
export const loginRequest = async (data) => {

  const res = await fetch(`${API_URL}usuarios/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Error al iniciar sesión");
  }

  const dataRes = await res.json();

  return dataRes;
};

// export const loginRequest = async (data) => {
//   const res = await fetch(`${API_URL}usuarios/login`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(data),
//   });

//   if (!res.ok) {
//     const error = await res.json();
//     throw new Error(error.message || "Error al iniciar sesión");
//   }

//   return res.json();
// };

// api/auth.api.js
export const registerRequest = async (data) => {
  const res = await fetch(`${API_URL}usuarios/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const dataRes = await res.json();

  // 🔥 ESTA ES LA CLAVE
  if (!res.ok) {
    throw {
      response: {
        data: dataRes,
        status: res.status,
      },
    };
  }

  return dataRes;
};
