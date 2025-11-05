import prisma from "../lib/prisma.js";

export const getChats = async (req,res) =>{

    const tokenUserId = req.userId;

    try{
        const chats = await prisma.chat.findMany({
            where:{
                userIDs:{
                    hasSome: [tokenUserId],
                },
            },
        });

        for (const chat of chats ){
            const receiverId = chat.userIDs.find((id) =>id!==tokenUserId);

            const receiver = await prisma.user.findUnique({
                where:{
                    id:receiverId,
                },
                select:{
                    id: true,
                    username: true,
                    avatar: true,
                }
            });
            chat.receiver=receiver;
        }
        return res.status(200).json(chats);
    }catch(err){
        console.log(err);
        res.status(500).json({message: "failed to retrieve all chats!"});
    }
}

export const getChat = async (req,res) =>{
  const tokenUserId = req.userId;
  const chatId = req.params.id;

  try{
    const chat = await prisma.chat.findUnique({
      where: { id: chatId },
      include: {
        messages: { orderBy: { createdAt: "asc" } },
      },
    });

    if (!chat || !chat.userIDs.includes(tokenUserId)) {
      return res.status(404).json({ message: "Chat not found or access denied" });
    }

    const receiverId = chat.userIDs.find((id) => id !== tokenUserId);
    const receiver = await prisma.user.findUnique({
      where: { id: receiverId },
      select: { id: true, username: true, avatar: true },
    });

    await prisma.chat.update({
      where: { id: chatId },
      data: {
        seenBy: { push: tokenUserId },
      },
    });

    res.status(200).json({ ...chat, receiver });
  }catch(err){
    console.log(err);
    res.status(500).json({ message: "failed to retrieve chat!" });
  }
};

export const addChat = async (req,res) =>{

    const tokenUserId = req.userId;

    try{
        const chat = await prisma.chat.create({
            data:{
                userIDs : [tokenUserId,req.body.receiverId],
            }
        });
        return res.status(200).json(chat);
    }catch(err){
        console.log(err);
        res.status(500).json({message: "failed to add chats!"});
    }

}

export const readChat = async (req,res) =>{

    const tokenUserId = req.userId;
    const chatId = req.params.id;

    try{
        const chat= await prisma.chat.update({
            where: {
                id:chatId,
                userIDs:{
                    hasSome: [tokenUserId],
                },
            },
            data:{
                seenBy:{
                    push:[tokenUserId],
                }
            }
        });
        return res.status(200).json(chat);
    }catch(err){
        console.log(err);
        res.status(500).json({message: "failed to update chats!"});
    }
}