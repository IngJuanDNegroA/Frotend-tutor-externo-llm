import Aside from "../components/pures/aside/Aside";
import { useChat } from "../hooks/useChat";
import { useAuth } from "../hooks/useAuth";
import NewChatForm from "../components/pures/newchat/NewChatForm.jsx";
import ConversacionEnVivo from "../components/pures/conversacion/ConversacionEnVivo";
import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";
import "../styles/chat.css";

const Chat = () => {
  const { currentChat } = useChat();
  const { user, logout } = useAuth();

  const [viewMenu, setViewMenu] = useState(true);

  return (
    <main className="main">
      {/* HEADER */}
      <header className="chat-header">
        {viewMenu === true ? (
          <IoMdClose
            className="header_hamburger"
            onClick={() => setViewMenu(false)}
          />
        ) : (
          <GiHamburgerMenu
            className="header_hamburger"
            onClick={() => setViewMenu(true)}
          />
        )}

        <h2>{user?.nombre || "Usuario"}</h2>

        <button onClick={logout} className="logout-btn">
          Cerrar sesión
        </button>
      </header>

      {/* CONTENIDO */}
      <div className="chat-body">
        {viewMenu ? <Aside /> : <></>}

        <div className="chat-content">
          {/* {!currentChat ? <NewChatForm /> : <></>} */}
          {!currentChat ? <NewChatForm /> : <ConversacionEnVivo />}
        </div>
      </div>
    </main>
  );
};

export default Chat;
