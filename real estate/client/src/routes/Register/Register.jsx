import { Link, useNavigate } from "react-router-dom";
import "./register.scss";
import { useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

const Register = () =>{

    const [inputs,setInputs] = useState({
        username : "",
        email : "",
        password : "",
    });

    const [error,setError] = useState("");

    const navigate = useNavigate();

    const handleChange = (e) =>{
        setInputs((prevValue) => ({...prevValue,[e.target.name]:e.target.value}));
    }

    const handleClick = async (e) =>{
        e.preventDefault();
        try{
            const res = await axios.post("http://localhost:8800/api/auth/register",inputs);
            navigate("/login");
        }catch(err){
            setError(err.response.data.message);
        }

    }


    return(
    <div className="register">
        <div className="createuser">
            <form>
            <h1>Create an Account</h1>
            <div className="userInfo">
                <input type="text" placeholder="Username" name="username" onChange={handleChange}/>
                <input type="text" placeholder="Email" name="email" onChange={handleChange}/>
                <input type="password" placeholder="Password" name="password" onChange={handleChange} />
                <button onClick={handleClick}>Register</button>
                {error && <span className="error">{error}</span>}
                <Link to="/login"><span>Do you have a account?</span></Link>
            </div>
            </form>
        </div>
        <div className="imageContainer">
            <img src="https://images.wydaily.com/wp-content/uploads/2023/08/blue-house-with-blue-roof-sky-background.jpg" alt="" />
        </div>
    </div>
    )
}

export default Register;