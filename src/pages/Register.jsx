import { useForm } from "react-hook-form";
import { useState } from "react";
import { registerRequest } from "../api/auth.api";
import { useNavigate } from "react-router-dom";
import "../styles/register.css";

export const Register = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const [selectedHobbies, setSelectedHobbies] = useState([]);
  const [customHobby, setCustomHobby] = useState("");

  const [modal, setModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState("success");

  const hobbiesList = [
    "futbol",
    "volleyball",
    "dibujo",
    "pintura",
    "bicicleta",
    "videojuegos",
    "skateboarding",
    "musica",
    "animales",
  ];

  const handleHobbyChange = (hobby) => {
    if (selectedHobbies.includes(hobby)) {
      setSelectedHobbies(selectedHobbies.filter((h) => h !== hobby));
    } else {
      setSelectedHobbies([...selectedHobbies, hobby]);
    }
  };

  const onSubmit = async (data) => {
    try {
      let hobbiesFinal = [...selectedHobbies];

      if (customHobby.trim() !== "") {
        hobbiesFinal.push(customHobby.trim().toLowerCase());
      }

      hobbiesFinal = [...new Set(hobbiesFinal)];

      const payload = {
        ...data,
        hobbies: hobbiesFinal,
        colegio: data.colegio || null,
      };

      let res = await registerRequest(payload);
      // console.log(res);

      setModalType("success");
      setModalMessage("Usuario registrado correctamente 🎉");
      setModal(true);

      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      console.error(err);

      let message = "Error al registrar usuario";

      if (err.response?.data?.message) {
        message = err.response.data.message;
      } else if (err.response?.data?.error) {
        message = err.response.data.error;
      } else if (err.message) {
        message = err.message;
      }

      if (message.includes("email")) {
        message = "El correo ya está registrado";
      } else if (message.includes("numeroDocumento")) {
        message = "El número de documento ya existe";
      }

      setModalType("error");
      setModalMessage(message);
      setModal(true);
    }
  };

  return (
    <div className="register-container">
      <h2>Registro</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("nombre", { required: true })} placeholder="Nombre" />
        <input {...register("apellido", { required: true })} placeholder="Apellido" />

        <input type="date" {...register("fechaNacimiento", { required: true })} />

        <select {...register("genero", { required: true })}>
          <option value="">Seleccione género</option>
          <option value="M">Masculino</option>
          <option value="F">Femenino</option>
        </select>

        <select {...register("tipoDocumento", { required: true })}>
          <option value="">Tipo documento</option>
          <option value="TI">TI</option>
          <option value="RC">RC</option>
          <option value="CC">CC</option>
          <option value="PPT">PPT</option>
        </select>

        <input {...register("numeroDocumento", { required: true })} placeholder="Número documento" />
        <input {...register("nacionalidad", { required: true })} placeholder="Nacionalidad" />
        <input {...register("ciudadResidencia", { required: true })} placeholder="Ciudad" />
        <input {...register("telefono", { required: true })} placeholder="Teléfono" />

        <input {...register("colegio")} placeholder="Colegio (opcional)" />

        <select {...register("grado", { required: true })}>
          <option value="">Seleccione grado</option>

          {[...Array(11)].map((_, i) => (
            <option key={i} value={`grado ${i + 1}`}>
              Grado {i + 1}
            </option>
          ))}

          <option value="universidad">Universidad</option>
        </select>

        <div className="hobbies">
          <p>Hobbies:</p>

          {hobbiesList.map((hobby) => (
            <label key={hobby}>
              <input
                type="checkbox"
                onChange={() => handleHobbyChange(hobby)}
              />
              {hobby}
            </label>
          ))}

          <input
            type="text"
            placeholder="Otro hobby..."
            value={customHobby}
            onChange={(e) => setCustomHobby(e.target.value)}
          />
        </div>

        <input type="email" {...register("email", { required: true })} placeholder="Correo" />

        <input
          type="password"
          {...register("password", { required: true, minLength: 6 })}
          placeholder="Contraseña"
        />

        <button type="submit">Registrarse</button>
      </form>

      {modal && (
        <div className="modal-overlay">
          <div className={`modal ${modalType}`}>
            <p>{modalMessage}</p>
            <button onClick={() => setModal(false)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
};