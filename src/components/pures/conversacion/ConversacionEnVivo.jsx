import { useContext, useEffect, useRef, useState } from "react";
import { FaMicrophone } from "react-icons/fa";
import { ChatContext } from "../../../context/ChatContext";
import {
  getMensajesByConversacion,
  createMensaje,
} from "../../../api/chat.api";
import MensajeAsistente from "./MensajeAsistente";
import { generateChatPDF } from "../../../utils/generateChatPDF";
import { AuthContext } from "../../../context/AuthContext";
import "../../../styles/chatlive.css";

const ConversacionEnVivo = () => {

  const { currentChat, setCurrentChat } = useContext(ChatContext);
  const { user } = useContext(AuthContext);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
const listeningRef = useRef(false);

  const endRef = useRef(null);
  const pdfRef = useRef();
  const recognitionRef = useRef(null);

  const scroll = () => endRef.current?.scrollIntoView({ behavior: "smooth" });

  // ===============================
  // 🔥 CARGAR MENSAJES
  // ===============================
  useEffect(() => {
    if (!currentChat?.idconversacion) return;
    if (currentChat?.mensajes?.length) return;

    const load = async () => {
      try {
        const data = await getMensajesByConversacion(
          currentChat.idconversacion,
        );

        setCurrentChat((prev) => ({
          ...prev,
          mensajes: data,
        }));
      } catch (err) {
        console.error(err);
      }
    };

    load();
  }, [currentChat?.idconversacion]);

  useEffect(() => {
    scroll();
  }, [currentChat?.mensajes]);

useEffect(() => {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) return;

  const recognition = new SpeechRecognition();

  recognition.lang = "es-ES";
  recognition.continuous = true;
  recognition.interimResults = true;

  recognitionRef.current = recognition;

  return () => {
    recognition.stop();
  };
}, []);

// ===============================
// 🎤 RECONOCIMIENTO DE VOZ
// ===============================
const startListening = () => {
  const recognition = recognitionRef.current;

  if (!recognition) {
    alert("Tu navegador no soporta reconocimiento de voz");
    return;
  }

  if (listeningRef.current) {
    recognition.stop();
    setListening(false);
listeningRef.current = false;
    return;
  }

  recognition.start();
  setListening(true);
listeningRef.current = true;

  recognition.onresult = (event) => {
    const lastResult =
      event.results[event.results.length - 1];

    if (lastResult.isFinal) {
      const transcript = lastResult[0].transcript;

      setInput((prev) => prev + " " + transcript);
    }
  };

  recognition.onerror = (error) => {
    console.error(error);
    setListening(false);
  };

  recognition.onend = () => {
    if (listening) {
      recognition.start();
    }
  };
};


  // ===============================
  // 🚀 ENVIAR MENSAJE
  // ===============================
  const handleSend = async () => {
    if (!input.trim()) return;

    const contenido = input;
    setInput("");

    const mensajeUsuario = {
      idmensaje: Date.now(),
      contenido,
      emisor: "USER",
    };

    const mensajeLoading = {
      idmensaje: "loading-" + Date.now(),
      contenido: "",
      emisor: "AGENTE",
    };

    setCurrentChat((prev) => ({
      ...prev,
      mensajes: [...(prev?.mensajes || []), mensajeUsuario, mensajeLoading],
    }));

    try {
      const res = await createMensaje({
        contenido,
        idconversacion: currentChat.idconversacion,
      });

      setCurrentChat((prev) => ({
        ...prev,
        mensajes: prev.mensajes.map((m) =>
          m.idmensaje === mensajeLoading.idmensaje ? res.agent : m,
        ),
      }));
    } catch (error) {
      console.error("Error:", error);

      setCurrentChat((prev) => ({
        ...prev,
        mensajes: prev.mensajes.map((m) =>
          m.idmensaje === mensajeLoading.idmensaje
            ? {
              ...m,
              contenido: "❌ Error al responder",
            }
            : m,
        ),
      }));
    }
  };

  return (
    <div className="chatlive">
      {/* MENSAJES */}
      <div className="chatlive__messages" ref={pdfRef}>
        {currentChat?.mensajes?.map((m) => {
          const isUser = (m.emisor || m.rol) === "USER";

          return (

            <div
              key={m.idmensaje}
              className={`chatlive__message ${isUser ? "chatlive__message--user" : "chatlive__message--bot"
                }`}
            >
              {isUser ? (
                m.contenido
              ) : (
                <MensajeAsistente
                  contenido={m.contenido}
                  isStreaming={m.idmensaje?.toString().startsWith("loading")}
                />
              )}
              {
                // console.log(m.contenido)
              }
            </div>
          );
        })}

        <div ref={endRef} />

        <button
          className="chatlive__download"
          onClick={() => generateChatPDF(pdfRef.current)}
        >
          Descargar PDF
        </button>
      </div>

      {/* INPUT */}
      <div className="chatlive__input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu mensaje..."
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />

        <div style={{ display: "flex", gap: "10px" }}>
  <button
    onClick={startListening}
    style={{
      backgroundColor: listening ? "red" : "#444",
      color: "white",
      border: "none",
      borderRadius: "8px",
      padding: "10px",
      cursor: "pointer",
    }}
  >
    {listening ? "⏹️" : <FaMicrophone />}
  </button>

  <button onClick={handleSend}>
    Enviar
  </button>
</div>

      </div>
    </div>
  );
};

export default ConversacionEnVivo;
