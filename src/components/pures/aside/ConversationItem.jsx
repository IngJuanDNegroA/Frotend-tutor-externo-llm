import formatearFecha from "../../../utils/formateaFecha";

const ConversationItem = ({ data, isActive, onClick }) => {
//   console.log("RENDERIZANDO ITEM", data);
  return (
    <button
      className={`aside__item ${isActive ? "active" : ""}`}
      onClick={onClick}
    >
      <div className="aside__item-content">
        <span className="title">{data.titulo || "Sin título"}</span>

        <span className="preview">
          {formatearFecha(data.updatedAt) || "Sin mensajes"}
        </span>
      </div>
    </button>
  );
};

export default ConversationItem;
