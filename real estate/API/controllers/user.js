import prisma from "../lib/prisma.js";
import bcrypt from "bcrypt";

export const getUsers = async (req,res) =>{
    try{
        const users = await prisma.user.findMany();
        return res.status(200).json(users);
    }catch(err){
        console.log(err);
        res.status(500).json({message: "failed to retrieve all users!"});
    }
}

export const getUser = async (req,res) =>{

    const userId = req.params.id;
    try{
        const user = await prisma.user.findUnique({
            where : {id:userId},
        })
        return res.status(200).json(user);  
    }catch(err){
        console.log(err);
        res.status(500).json({message: "failed to retrieve user!"});
    }

}

export const updateUser = async (req,res) =>{

    const userId = req.params.id;
    const tokenUserId = req.userId;
    const {password,avatar,username,email} = req.body;

    if( userId !== tokenUserId) return res.status(403).json({message:"User not Authorized"});
    let hashedPassword = null;

    if(password) {
        hashedPassword = await bcrypt.hash(password,10);
    }

    try{
        const updatedUser = await prisma.user.update({
            where : {id:userId},
            data : {
                ...(username && {username}),
                ...(email && {email}),
                ...(hashedPassword && {password:hashedPassword}),
                ...(avatar && {avatar}),
            }
        })

        return res.status(200).json(updatedUser);
    }catch(err){
        console.log(err);
        res.status(500).json({message: "failed to update user!"});
    }
    
}

export const deleteUser = async (req,res) =>{

    const userId = req.params.id;
    const tokenUserId = req.userId;

    if( userId !== tokenUserId) return res.status(403).json({message:"User not Authorized"});

    try{
        const deletedUser  = await prisma.user.delete({
            where: {id:userId},
        })
        return res.status(200).json(deletedUser);

    }catch(err){
        console.log(err);
        res.status(500).json({message: "failed to delete user!"});
    }

}

export const savePost = async (req,res) =>{

    const postId = req.body.postId;
    const tokenUserId = req.userId;

    try{
        const savedPost = await prisma.savedPost.findUnique({
            where: {
                userId_postId :{
                    postId,
                    userId: tokenUserId,
                }
            }
        });

        if(savedPost){
            await prisma.savedPost.delete({
                where:{
                    id:savedPost.id,
                }
            })
            return res.status(200).json({message:"Post unsaved successfully"});
        }
        else{
            await prisma.savedPost.create({
                data:{
                    userId: tokenUserId,
                    postId,
                }
            })
            return res.status(200).json({message:"Post saved successfully"})
        }
    

    }catch(err){
        console.log(err);
        res.status(500).json({message: "failed to delete user!"});
    }

}

export const getProfilePosts = async (req,res) =>{

    const tokenUserId = req.params.id;

    try{
        const userPosts = await prisma.post.findMany({
            where: {userId: tokenUserId},
        });
        const saved = await prisma.savedPost.findMany({
            where: {userId: tokenUserId},
            include : {
                post: true,
            }
        });

        const savedPosts = saved.map(item => (item.post))
        return res.status(200).json({userPosts,savedPosts});  
    }catch(err){
        console.log(err);
        res.status(500).json({message: "failed to retrieve posts!"});
    }

}