import prisma from "../lib/prisma.js";
import bcrypt from "bcrypt";
import jwt  from "jsonwebtoken";


export const Register = async (req,res) =>{

    const {username,email,password} = req.body;

    try{

    const hashedPassword = await bcrypt.hash(password,10);

    const newUser = await prisma.user.create({
        data: {
            username,
            email,
            password : hashedPassword,
        },
    });


    res.status(201).json({message : "user created successfully"});
}catch (err){
    console.log(err);
    res.status(500).json({message : "failed to create user"});
}

}

export const Login = async (req,res) =>{

    const {email,password} = req.body;
    

    try{
        //check existing user

        const user =  await prisma.user.findUnique({
            where:{email},
        });

        if(!user) return res.status(401).json({message : "Invalid credentials"});


        //check password

        const isPassword = await bcrypt.compare(password,user.password);
        if(!isPassword) return res.status(401).json({message : "Invalid Password"}); 

        const age = 1000 * 60 * 60 * 24 * 5;

        const token = jwt.sign(
            {
                id: user.id,
                isAdmin: false,
            },
            process.env.JWT_SECRET_KEY,
            {expiresIn : age}
        );

        const {password:userPassword,...userInfo} = user;

        res.cookie("token",token,{
            httpOnly : true,
            maxAge : age,
        }).status(200).json(userInfo);
    }catch(err){
        console.log(err);
        res.status(500).json({message : "Login failed"});
    }
    
}

export const Logout = (req,res) =>{
    res.clearCookie("token").status(200).json("user logged out");
}