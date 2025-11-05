import { useContext, useState } from "react";
import "./navbar.scss";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Navbar = () =>{

    const [open,setOpen] = useState(false);

    const {currentUser} = useContext(AuthContext);

    return (
        <div className="navbar">
            <div className="left">
                <div className="logo">
                    <img src="https://img.pikbest.com/png-images/20241101/modern-logo-design-for-real-estate--26-property-brands_11035071.png!sw800" alt="logo" />
                    <a href="/"><span style={{fontSize: "22px"}}>RealEstate</span></a>
                </div>
                <a href="/">
                <div className="home">
                    <span>Home</span>
                </div>
                </a>
                <a href="/aboutus">
                <div className="about">
                    <span>About</span>
                </div>
                </a>
                <a href="/">
                <div className="contact">
                    <span>Contact</span>
                </div>
                </a>
                <a href="/">
                <div className="agent">
                    <span>Agents</span>
                </div>
                </a>
                <Link to={"/list"}>
                    <div className="post"><span>Posts</span></div>
                </Link>
                
            </div>
            <div className="right">
                {currentUser ? <div className="user">
                     <div className="image">
                        <img src={currentUser.avatar} alt="" />
                        <span>{currentUser.username}</span>
                    </div>
                    <div className="button">
                        <Link to={"/profile"}><button>Profile</button></Link>
                        <div className="notification">3</div>
                    </div>
                </div> 
                    :<>
                    <Link to={"/login"}><div className="signin">
                    <button className="button">Sign in</button>
                </div></Link>
                <Link to={"/register"}>
                <div className="signup">
                    <button className="signupbutton">Sign up</button>
                </div></Link></>}
                <div className="menuicon">
                    <img src="https://cdn-icons-png.flaticon.com/512/3388/3388823.png" alt="" onClick={()=>setOpen(!open)} />
                </div>
                <div className={open ? "menu active" : "menu"}>
                    <a href="/">Home</a>
                    <a href="/">About</a>
                    <a href="/">Contact</a>
                    <a href="/">Agents</a>
                    <a href="/">Sign in</a>
                    <a href="/">Sign up</a>
                </div>
            </div>
        </div>
    )
} 

export default Navbar;