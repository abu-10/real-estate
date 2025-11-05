import { useContext, useState } from "react";
import "./profileupdatepage.scss";
import { AuthContext } from "../../context/AuthContext";
import Request from "../../lib/Request";
import { useNavigate } from "react-router-dom";
import UploadWidget from "../../components/uploadWidget/UploadWidget";

const ProfileUpdatePage = () =>{

    const {currentUser} = useContext(AuthContext);
    const {update, handleUploadComplete} = useContext(AuthContext);
    const [error,setError] = useState("");
    const [inputs,setInputs] = useState({
        username: "",
        email: "",
        password: "",
    });

    const [avatar,setAvatar] = useState(currentUser?.avatar || "");

    const navigate = useNavigate();

    const handleChange = (e) =>{
        setInputs((prevvalue) => ({...prevvalue,[e.target.name]:e.target.value}));
    }

    const handleUpload = async (url) => {
        setAvatar(url);
        await handleUploadComplete(url);
    };

    const handleClick = async (e) =>{
        e.preventDefault();
        try{
            await update(inputs);
            navigate("/profile");
        }catch(err){
            console.log(err);
            setError(err.response.data.message);
        }
    }
    return (
        <div className="updatepage">
            <div className="updateContainer">
                <div className="wrapper">
                    <h1>Update Profile</h1>
                    <input type="text" placeholder="Username" name="username" defaultValue={currentUser.username} onChange={handleChange}/>
                    <input type="email" placeholder="email" name="email" defaultValue={currentUser.email} onChange={handleChange}/>
                    <input type="password" placeholder="Password" name="password" onChange={handleChange} />
                    <button onClick={handleClick}>Update</button>
                    {error && <span>{error}</span>}
                </div>

            </div>
            <div className="imageContainer">
                <img src={avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="User avatar"/>
                <UploadWidget folder="avatars" multiple={false} onUploadComplete={(url) => setAvatar(url)}/>
            </div>
        </div>
    )
}

export default ProfileUpdatePage;