import express from "express";
import authRouter from "./routes/auth.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import testUserRouter from "./routes/testuser.js";
import userRouter from "./routes/user.js";
import uploadRoute from "./routes/upload.js";
import postsRouter from "./routes/posts.js";
import chatRouter from "./routes/chats.js";
import messageRouter from "./routes/messages.js";

const app = express();
const port=8800;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));

app.use("/api/auth", authRouter);
app.use("/api/checkuser", testUserRouter);
app.use("/api/user", userRouter);
app.use("/api/upload", uploadRoute);
app.use("/api/posts", postsRouter);
app.use("/api/chats", chatRouter);
app.use("/api/messages", messageRouter);

app.listen(port, () =>{
    console.log(`Server is running on port ${port}`);
})