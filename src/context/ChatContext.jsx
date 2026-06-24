import { createContext, useState } from "react";
import { getConversacionesByUsuario } from "../api/chat.api";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [conversations, setConversations] = useState([]);
    const [currentChat, setCurrentChat] = useState(null);
    const [loading, setLoading] = useState(false);

    const loadConversations = async (user) => {
        if (!user) return;

        try {
            setLoading(true);
            const data = await getConversacionesByUsuario(user.idusuario);
            setConversations(data);
        } catch (error) {
            console.error("Error cargando conversaciones:", error);
        } finally {
            setLoading(false);
        }
    };


    const selectConversation = (chatOrId) => {

        if (currentChat !== null) {

            if (chatOrId === currentChat.idconversacion) {
                return

            }
        }


        if (typeof chatOrId === "object") {
            setCurrentChat(chatOrId);
            return;
        }

        const chat = conversations.find(
            (c) => c.idconversacion === chatOrId
        );

        setCurrentChat(chat || null);
    };

    const createNewConversation = () => {
        setCurrentChat(null);
    };

    const updateConversationMessages = (idconversacion, mensajes) => {
        setConversations((prev) =>
            prev.map((c) =>
                c.idconversacion === idconversacion
                    ? { ...c, mensajes }
                    : c
            )
        );
    };

    const addMessage = (message) => {
        setCurrentChat((prev) => ({
            ...prev,
            mensajes: [...(prev?.mensajes || []), message],
        }));
    };

    return (
        <ChatContext.Provider
            value={{
                conversations,
                currentChat,
                loading,

                setConversations,
                setCurrentChat,

                loadConversations,
                selectConversation,
                createNewConversation,
                updateConversationMessages,
                addMessage,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
};