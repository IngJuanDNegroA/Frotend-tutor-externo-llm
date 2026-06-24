import { useEffect, useState, useRef, memo } from "react";
import { FaVolumeUp, FaStop } from "react-icons/fa";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";

import "katex/dist/katex.min.css";
import "highlight.js/styles/github.css";
import "../../../styles/mensajeAsistente.styles.css"
const VELOCIDAD = 12; // ms por carácter

const MensajeAsistente = ({ contenido = "", isStreaming = false }) => {
    const [textoVisible, setTextoVisible] = useState(
        isStreaming ? "" : contenido
    );

const [isSpeaking, setIsSpeaking] = useState(false);
const utteranceRef = useRef(null);

    useEffect(() => {
        if (!isStreaming) {
            setTextoVisible(contenido);
            return;
        }

        let i = 0;
        const interval = setInterval(() => {
            setTextoVisible(contenido.slice(0, i + 1));
            i++;

            if (i >= contenido.length) {
                clearInterval(interval);
            }
        }, VELOCIDAD);

        return () => clearInterval(interval);
    }, [contenido, isStreaming]);

const handleSpeak = () => {
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }

    const textoLimpio = contenido
    // Encabezados
    .replace(/^#{1,6}\s+/gm, "")

    // Negritas y cursivas
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/_(.*?)_/g, "$1")

    // Código
    .replace(/`([^`]*)`/g, "$1")
    .replace(/```[\s\S]*?```/g, "")

    // Enlaces Markdown
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")

    // Listas
    .replace(/^\s*[-*+]\s+/gm, "")

    // Numeraciones
    .replace(/^\d+\.\s+/gm, "")

    // Saltos excesivos
    .replace(/\n+/g, ". ")
.replace(/\$\$(.*?)\$\$/gs, "")
.replace(/\$(.*?)\$/g, "")
    .trim();

const utterance = new SpeechSynthesisUtterance(textoLimpio);

    utterance.lang = "es-ES";
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
        setIsSpeaking(true);
    };

    utterance.onend = () => {
        setIsSpeaking(false);
    };

    utterance.onerror = () => {
        setIsSpeaking(false);
    };

    utteranceRef.current = utterance;

    speechSynthesis.speak(utterance);
};

const handleStop = () => {
    speechSynthesis.cancel();
    setIsSpeaking(false);
};

    return (
        <div className="mensaje-asistente">
            <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkMath]}
                rehypePlugins={[rehypeHighlight, rehypeKatex]}
            >
                {textoVisible}
            </ReactMarkdown>

            <div className="mensaje-asistente__tts">
    <button
    onClick={isSpeaking ? handleStop : handleSpeak}
    className="mensaje-asistente__tts-button"
    style={{
    backgroundColor: isSpeaking ? "#dc2626" : "#2563eb",
}}
>
    {isSpeaking ? (
        <>
            <FaStop />
            <span>Detener</span>
        </>
    ) : (
        <>
            <FaVolumeUp />
            <span>Escuchar</span>
        </>
    )}
</button>
</div>

            {isStreaming && textoVisible.length < contenido.length && (
                <span className="cursor">▍</span>
            )}
        </div>
    );
};

export default memo(MensajeAsistente);