import { IoChatbubbleEllipses } from "react-icons/io5";

const NewChatButton = ({ onClick }) => {
    return (
        <button className="aside__new" onClick={onClick}>
            <IoChatbubbleEllipses size={18} className="icon_newmessage" />
            Nueva conversación
        </button>
    );
};

export default NewChatButton;