import { useForm, Controller } from "react-hook-form";
import { useContext, useEffect, useState } from "react";
import Select from "react-select";
import {
  getAsignaturas,
  getTemasByAsignatura,
} from "../../../api/catalogo.api";
import { createConversacion, createMensaje } from "../../../api/chat.api";
import { AuthContext } from "../../../context/AuthContext";
import { ChatContext } from "../../../context/ChatContext";
import "../../../styles/newchat.css";

const customStyles = {
  control: (base, state) => ({
    ...base,
    backgroundColor: "#343541",
    borderColor: state.isFocused ? "#10a37f" : "#2f2f2f",
    boxShadow: state.isFocused ? "0 0 0 1px #10a37f" : "none",
    "&:hover": { borderColor: "#10a37f" },
    borderRadius: "10px",
    minHeight: "44px",
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: "#2d2f3a",
    borderRadius: "10px",
    overflow: "hidden",
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? "#10a37f33" : "transparent",
    color: "#fff",
    cursor: "pointer",
  }),
  singleValue: (base) => ({
    ...base,
    color: "#fff",
  }),
  placeholder: (base) => ({
    ...base,
    color: "#888",
  }),
};

const NewChatForm = () => {
  const { user } = useContext(AuthContext);

  const { setConversations, selectConversation, setCurrentChat } =
    useContext(ChatContext);

  const { control, handleSubmit, watch, resetField } = useForm();

  const [asignaturas, setAsignaturas] = useState([]);
  const [temas, setTemas] = useState([]);
  const [temasRaw, setTemasRaw] = useState([]);
  const [subtemas, setSubtemas] = useState([]);

  const selectedAsignatura = watch("asignatura");
  const selectedTema = watch("tema");

  // ===============================
  // 🔥 CARGAR ASIGNATURAS
  // ===============================
  useEffect(() => {
    const load = async () => {
      const data = await getAsignaturas();
      setAsignaturas(
        data.map((a) => ({
          value: a.idasignatura,
          label: a.nombre,
        })),
      );
    };
    load();
  }, []);

  // ===============================
  // 🔥 CARGAR TEMAS
  // ===============================
  useEffect(() => {
    if (!selectedAsignatura) {
      setTemas([]);
      setTemasRaw([]);
      return;
    }

    const loadTemas = async () => {
      const data = await getTemasByAsignatura(selectedAsignatura.value);

      setTemasRaw(data);

      setTemas(
        data.map((t) => ({
          value: t.idtema,
          label: t.nombre,
        })),
      );

      resetField("tema");
      resetField("subtema");
      setSubtemas([]);
    };

    loadTemas();
  }, [selectedAsignatura]);

  // ===============================
  // 🔥 CARGAR SUBTEMAS
  // ===============================
  useEffect(() => {
    if (!selectedTema) {
      setSubtemas([]);
      return;
    }

    const temaSeleccionado = temasRaw.find(
      (t) => t.idtema === selectedTema.value,
    );

    if (!temaSeleccionado?.subtemas) {
      setSubtemas([]);
      return;
    }

    setSubtemas(
      temaSeleccionado.subtemas.map((s) => ({
        value: s.idtema,
        label: s.nombre,
      })),
    );
  }, [selectedTema, temasRaw]);

  // ===============================
  // 🚀 SUBMIT
  // ===============================
  const onSubmit = async (data) => {
    try {
      const nuevaConversacion = await createConversacion({
        temaName: data.tema?.label,
        temaId: data.tema?.value,
        idusuario: user.idusuario,
      });

      const mensajeUsuario = {
        idmensaje: Date.now(),
        contenido: `${data.asignatura.label} - ${data.tema.label} - ${data.subtema ? data.subtema.label : "sin subtema"}`,
        emisor: "USER",
        idconversacion: nuevaConversacion.idconversacion,
      };

      const mensajeLoading = {
        idmensaje: "loading",
        contenido: "...",
        emisor: "AGENTE",
      };

      const nueva = {
        ...nuevaConversacion,
        mensajes: [mensajeUsuario, mensajeLoading],
      };

      setConversations((prev) => [nueva, ...prev]);

      selectConversation(nueva);

      createMensaje({
        contenido: data,
        idconversacion: nuevaConversacion.idconversacion,
        isNewConversation: true,
      }).then((res) => {
        setCurrentChat((prev) => ({
          ...prev,
          mensajes: prev.mensajes.map((m) =>
            m.idmensaje === "loading" ? res.agent : m,
          ),
        }));
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="newchat">
      <div className="newchat__card">
        <h2 className="newchat__title">Nueva conversación</h2>

        <form className="newchat__form" onSubmit={handleSubmit(onSubmit)}>
          {/* ASIGNATURA */}
          <div className="newchat__field">
            <label className="newchat__label">Asignatura</label>
            <Controller
              control={control}
              name="asignatura"
              render={({ field }) => (
                <Select
                  {...field}
                  options={asignaturas}
                  placeholder="Selecciona una asignatura"
                  styles={customStyles}
                />
              )}
            />
          </div>

          {/* TEMA */}
          <div className="newchat__field">
            <label className="newchat__label">Tema</label>
            <Controller
              control={control}
              name="tema"
              render={({ field }) => (
                <Select
                  {...field}
                  options={temas}
                  placeholder="Selecciona un tema"
                  styles={customStyles}
                  isDisabled={!temas.length}
                />
              )}
            />
          </div>

          {/* SUBTEMA */}
          <div className="newchat__field">
            <label className="newchat__label">Subtema</label>
            <Controller
              control={control}
              name="subtema"
              render={({ field }) => (
                <Select
                  {...field}
                  options={subtemas}
                  placeholder="Selecciona un subtema"
                  styles={customStyles}
                  isDisabled={!subtemas.length}
                />
              )}
            />
          </div>

          <button className="newchat__button">Iniciar conversación</button>
        </form>
      </div>
    </div>
  );
};

export default NewChatForm;
