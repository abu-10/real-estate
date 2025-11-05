/**
 * @type {import('@prisma/client').PrismaClient}
 */
import prisma from "../lib/prisma.js";
import jwt from "jsonwebtoken";

export const getPosts = async (req, res) => {
  const query = req.query;
  console.log("Received query:", query);

  try {
    const allPosts = await prisma.post.findMany();
    console.log("Total posts in DB:", allPosts.length);

    const posts = await prisma.post.findMany({
      where: {
        city: query.city ? { contains: query.city, mode: "insensitive" } : undefined,
        type: query.type || undefined,
        property: query.property || undefined,
        bedroom: {
            gte : query.bedroom ? parseInt(query.bedroom) : 1,
        },
        price: {
          gte: query.minPrice ? parseInt(query.minPrice) : 0,
          lte: query.maxPrice ? parseInt(query.maxPrice) : 1000000,
        },
      },
    });

    console.log("Posts after filter:", posts.length);
    res.status(200).json(posts);
  } catch (err) {
    console.error("Prisma error:", err);
    res.status(500).json({ message: "unable to fetch posts" });
  }
};

export const getPost = async (req, res) => {
  const postId = req.params.id;

  try {
    // ✅ Get the post first
    const post = await prisma.post.findUnique({
      where: { id: postId },
      include: {
        postDetail: true,
        user: {
          select: {
            username: true,
            avatar: true,
          },
        },
      },
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // ✅ Check token
    const token = req.cookies?.token;
    if (!token) {
      // No token → not saved
      return res.status(200).json({ ...post, isSaved: false });
    }

    // ✅ Verify token synchronously (simpler)
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);

      const saved = await prisma.savedPost.findUnique({
        where: {
          userId_postId: {
            userId: payload.id,
            postId: postId,
          },
        },
      });

      return res.status(200).json({ ...post, isSaved: !!saved });
    } catch (err) {
      // Invalid token → treat as guest
      return res.status(200).json({ ...post, isSaved: false });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "unable to fetch posts" });
  }
};

export const addPost = async (req,res) =>{
    
    const body = req.body;
    const tokenUserId = req.userId;

    console.log(body.postData);
    console.log(body.postDetail);

    try{
        const post = await prisma.post.create({
            data: {
                ...body.postData,
                userId:tokenUserId,
                postDetail:{
                    create:body.postDetail,
                } 
            }
        });

        return res.status(200).json(post);
    }catch(err){
        console.log(err);
        return res.status(500).json({message: "failed to add post"});
    }
    
}
export const updatePost = (req,res) =>{
    
}

export const deletePost = async (req,res) =>{

    const tokenUserId = req.userId;
    const postId = req.params.id;

    try{
        const post = await prisma.post.findUnique({
            where: {id: postId},
        });

        if(post.userId !== tokenUserId) return res.status(403).json({message: "Not Authorized to delete the post"});

        await prisma.post.delete({
            where: {id: postId}
        });
        return res.status(200).json({message: "post deleted successfully"});
    }catch(err){
        console.log(err);
        return res.status(500).json({message: "failed to delete user"});
    }
    
}

export const savePost = async (req,res) =>{

    const tokenUserId = req.userId;
    const postId = req.params.id;

    try{
        const post = await prisma.post.findUnique({
            where: {id: postId},
        });

        if(post.userId !== tokenUserId) return res.status(403).json({message: "Not Authorized to delete the post"});

        await prisma.post.delete({
            where: {id: postId}
        });
        return res.status(200).json({message: "post deleted successfully"});
    }catch(err){
        console.log(err);
        return res.status(500).json({message: "failed to delete user"});
    }
    
}