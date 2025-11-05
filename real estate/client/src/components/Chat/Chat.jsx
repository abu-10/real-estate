import { useContext, useEffect, useState } from "react";
import "./chat.scss";
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import Request from "../../lib/Request";
import { AuthContext } from "../../context/AuthContext";
import { SocketContext } from "../../context/SocketContext";

const Chat = ({chats}) =>{

    const [chat,setChat] = useState(null);
    const {currentUser} = useContext(AuthContext);
    const {socket} = useContext(SocketContext);
    const [text,setText] = useState("");
    
    const handleOpenChat = async (id,receiver) =>{
        try{
            const res = await Request("/chats/"+id);
            setChat({...res.data,receiver});
        }catch(err){
            console.log(err);
        }
    }

    const handleSubmit = async (e) => {
  e.preventDefault();

  if (!text.trim() || !chat) return;
  
  try {
    const res = await Request.post(`/messages/${chat.id}`, { text });

    setChat((prev) => ({
  ...prev,
  messages: [...prev.messages, res.data],
  lastMessage: res.data.text,
}));
    setText("");

    if (chat.receiver?.id) {
      socket.emit("sendMessage", {
        receiverId: chat.receiver.id,
        data: res.data,
      });
    }
    else {
  console.warn("⚠️ No receiver found in chat", chat);
}
  } catch (err) {
    console.log(err);
  }
};

    useEffect(() => {
  if (!chat || !socket) return;

  const read = async () => {
    try {
      await Request.put("/chats/read/" + chat.id);
    } catch (err) {
      console.log(err);
    }
  };

  const handleIncoming = (data) => {
    if (chat.id === data.chatId) {
      setChat((prev) => ({
        ...prev,
        messages: [...prev.messages, data],
      }));
      read();
    }
  };

  socket.on("getMessage", handleIncoming);

  return () => socket.off("getMessage", handleIncoming);
}, [chat, socket]);

    return (
        <div className="chat">  
            <h1>Messages</h1>
            <div className="messages">
            {
                chats.map((chat) => (
                    <div className="message" key={chat.id} onClick={() => handleOpenChat(chat.id,chat.receiver)}>
                        <img src={chat.receiver.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="" />
                        <span><b>{chat.receiver.username}</b></span>
                        <p>{chat.lastMessage}</p>
                    </div>
                ))
            }
            
            </div>
            {chat && <div className="chatbox" key={chat.id}>
                <div className="top">
                    <div className="user">
                        <img src={chat.receiver.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="" />
                        <span><b>{chat.receiver.username}</b></span>
                    </div>
                    <div className="close">
                        <CloseOutlinedIcon onClick={() => setChat(null)}/>
                    </div>
                </div>
                <div className="middle">
                {chat.messages.map((message) => (
                    <div key={message.id} className={`ping ${message.userId === currentUser.id ? "sent" : "received"}`}>
                        <div className="para">
                            <p>{message.text}</p>
                        </div>
                        <div className="time">
                            <span>{new Date(message.createdAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                                })}
                            </span>
                        </div>
                    </div>
                    ))}
                </div>
                <div className="bottom">
                    <textarea name="text" id="text" value={text}
                     onChange={(e)=>setText(e.target.value)} placeholder="type your message here"></textarea>
                    <button onClick={handleSubmit}>Send</button>
                </div>
            </div>}
        </div>
    )
}

export default Chat;
