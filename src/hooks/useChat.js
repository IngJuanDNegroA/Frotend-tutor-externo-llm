import { useContext, useEffect } from "react";
import { ChatContext } from "../context/ChatContext";
import { AuthContext } from "../context/AuthContext";

export const useChat = () => {
    const {
        conversations,
        currentChat,
        loading,
        loadConversations,
        selectConversation,
        createNewConversation,
        addMessage,
    } = useContext(ChatContext);

    const { user } = useContext(AuthContext);

    // 🔥 cargar conversaciones automáticamente al tener usuario
    useEffect(() => {
        if (user) {
            loadConversations(user);
        }
    }, [user, currentChat?.idconversacion]);

    return {
        // estado
        conversaciones: conversations,
        currentChat,
        activeId: currentChat?.idconversacion || null,
        loading,

        // acciones
        selectConversation,
        createNewConversation,
        addMessage,
    };
};