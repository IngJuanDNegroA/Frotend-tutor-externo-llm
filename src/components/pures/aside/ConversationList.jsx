import ConversationItem from "./ConversationItem";

const ConversationList = ({ conversaciones, activeId, onSelect }) => {
    return (
        <div className="aside__list">
            {conversaciones.map((c) => (
                <ConversationItem
                    key={c.idconversacion}
                    data={c}
                    isActive={c.idconversacion === activeId}
                    onClick={() => onSelect(c.idconversacion)}
                />
            ))}
        </div>
    );
};

export default ConversationList;