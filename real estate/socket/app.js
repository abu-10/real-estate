import {Server} from "socket.io";

const io = new Server({
    cors:{
        origin:"http://localhost:3000",
    }
});

io.on("connection",(socket) =>{
    socket.on("test",(data) => {
        console.log(data);
    })
});

let onlineUser = [];

const addUser = (userId,socketId) => {
    const userExist = onlineUser.find((user) => (user.userId === userId));
    if(!userExist){
        onlineUser.push({userId,socketId});
    }
}

const removerUser = (socketId) =>{
    onlineUser = onlineUser.filter((user) => (user.socketId !== socketId));
}

const getUser = (userId) => {
    return onlineUser.find((user) => (user.userId === userId))
}
io.on("connection", (socket) =>{
    socket.on("newUser",(userId) =>{
        addUser(userId,socket.id);
    })

    socket.on("sendMessage", ({ receiverId, data }) => {
  const receiver = getUser(receiverId);
  if (receiver && receiver.socketId) {
    io.to(receiver.socketId).emit("getMessage", data);
  } else {
    console.log(`Receiver ${receiverId} is not online — skipping emit`);
  }
})
    socket.on("disconnect",() =>{
        removerUser(socket.id);
    })
})

io.listen("4000");