import { Link, useLoaderData, useNavigate } from "react-router-dom";
import Chat from "../../components/Chat/Chat";
import List from "../../components/List/List";
import Request from "../../lib/Request";
import "./profile.scss";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const Profile = () =>{

    const navigate = useNavigate();
    const {logout} = useContext(AuthContext);
    const {currentUser} = useContext(AuthContext);

    const data = useLoaderData();

    const handleClick = async () =>{
        try{
            await logout();
            navigate("/login");
        }catch(err){
            console.log(err);
        }
    }
    return (
        <div className="profile">
            <div className="details">
                <div className="wrapper">
                    <div className="title">
                        <h1>User Information</h1>
                        <Link to={"/profile/update"}><button>Update Profile</button></Link>
                    </div>
                    <div className="userInfo">
                        <span>Avatar : <img src={currentUser.avatar} alt="" /></span>
                        <span>Username : <b>{currentUser.username}</b></span>
                        <span>Email : <b>{currentUser.email}</b></span>
                        <button onClick={handleClick}>Logout</button>
                    </div>
                    <div className="title">
                        <h1>My List</h1>
                        <Link to={"/addpost"}><button>Add New Post</button></Link>
                    </div>
                    <List posts = {data.userPosts}/>
                    <div className="title">
                        <h1>Saved List</h1>
                    </div>
                    <List posts = {data.savedPosts}/>
                </div>
            </div>
            <div className="chatspace">
                <div className="wrapper">
                    <Chat chats={data.chats}/>
                </div>
            </div>
        </div>
    )
}

export default Profile;