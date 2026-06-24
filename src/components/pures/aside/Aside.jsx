import "../../../styles/aside.css";
import { useChat } from "../../../hooks/useChat";
import { useState } from "react";
import { HiMenu } from "react-icons/hi";

import AsideHeader from "./AsideHeader";
import ConversationList from "./ConversationList";
import NewChatButton from "./NewChatButton";
import EmptyState from "./EmptyState";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";

const Aside = () => {
  const [open, setOpen] = useState(false);

  const {
    conversaciones,
    loading,
    selectConversation,
    createNewConversation,
    activeId,
  } = useChat();

  if (loading) {
    return <aside className="aside">Cargando...</aside>;
  }

  const handleSelect = (id) => {
    selectConversation(id);

    // 👇 cerrar drawer en móvil
    if (window.innerWidth <= 768) {
      setOpen(false);
    }
  };

  return (
    <>
      {/* BOTÓN MOBILE */}
      <button className="aside__toggle" onClick={() => setOpen(!open)}>
        {open === true ? (
          <IoMdClose className="header_hamburger_mov" />
        ) : (
          <GiHamburgerMenu className="header_hamburger_mov" />
        )}
      </button>

      {/* OVERLAY */}
      {open && (
        <div className="aside__overlay" onClick={() => setOpen(false)} />
      )}

      <aside className={`aside ${open ? "open" : ""}`}>
        <AsideHeader />

        {!conversaciones.length ? (
          <EmptyState />
        ) : (
          <ConversationList
            conversaciones={conversaciones}
            activeId={activeId}
            onSelect={handleSelect}
          />
        )}

        <NewChatButton onClick={createNewConversation} />
      </aside>
    </>
  );
};

export default Aside;
