import { useContext, useState } from "react";
import "./login.scss";
import Request from "../../lib/Request";
import { Navigate, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Login = () =>{

    const {login} = useContext(AuthContext);

    const [input,setInputs] = useState({
        email : "",
        password : "",
    });

    const [error,setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) =>{
        setInputs((prevValue) => ({...prevValue,[e.target.name]:e.target.value}))
    }

    const handleClick = async (e) =>{
        e.preventDefault();
        try{
            await login(input);
            navigate("/");

        }catch(err){
            setError(err.response.data.message);
        }

    }
    return (
        <div className="login">
            <div className="wrapper">
                <h1>Welcome Back</h1>
                <input type="text" placeholder="Email" name="email" onChange={handleChange} />
                <input type="password" placeholder="Password" name="password" onChange={handleChange}/>
                <button onClick={handleClick}>Login</button>
                {error && <span>{error}</span>}
                <span>Don't you have a account?</span>
            </div>
            <div className="imageContainer">
                <img src="https://images.wydaily.com/wp-content/uploads/2023/08/blue-house-with-blue-roof-sky-background.jpg" alt="" />
            </div>
        </div>
    )
}

export default Login;