import "./singlePage.scss";
import { singlePostData,userData } from "../../lib/dummydata";
import Slider from "../../components/Slider/Slider";
import Map from "../../components/Map/Map";
import 'leaflet/dist/leaflet.css';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import BedOutlinedIcon from '@mui/icons-material/BedOutlined';
import BathtubOutlinedIcon from '@mui/icons-material/BathtubOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import DirectionsBusFilledOutlinedIcon from '@mui/icons-material/DirectionsBusFilledOutlined';
import MessageOutlinedIcon from '@mui/icons-material/MessageOutlined';
import TurnedInNotOutlinedIcon from '@mui/icons-material/TurnedInNotOutlined';
import { useLoaderData, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import DOMPurify from "dompurify";
import Request from "../../lib/Request";


const SinglePage = () =>{

    const {currentUser} = useContext(AuthContext);
    const navigate = useNavigate();
    const post = useLoaderData();
    const [saved,setSaved] = useState(post.isSaved);
    
    const handleSave = async () =>{
        setSaved((prev) => !prev);
        if(!currentUser){
            navigate("/login")
        }
        try{
            await Request.post("/user/save", {postId:post.id});
        }catch(err){
            console.log(err);
            setSaved((prev) => !prev);
        }
    }

    return (
        <div className="singlepage">
            <div className="details">
                <div className="wrapper">
                    <Slider images={post.images} />
                    <div className="info">
                        <div className="top">
                            <div className="roomInfo">
                                <div className="title">
                                    <h1>{post.title}</h1>
                                </div>
                                <div className="address">
                                    <LocationOnOutlinedIcon />
                                    <span>{post.address}</span>
                                </div>
                                <div className="price">
                                    <span>${post.price}</span>
                                </div>
                            </div>
                            <div className="userInfo">
                                <div className="image">
                                    <img src={currentUser.avatar} alt="" />
                                </div>
                                <div className="name">
                                    <h4>{currentUser.username}</h4>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bottom"
                            dangerouslySetInnerHTML={{__html: DOMPurify.sanitize(post.postDetail.desc),}}
                        />
                    </div>
                </div>
            </div>
            <div className="features">
                <div className="wrapper">
                    <p className="title">General</p>
                    <div className="boxes">
                        <div className="things">
                            <div className="image">
                                <img src="https://thumbs.dreamstime.com/b/utility-bills-icons-flat-style-house-sign-water-gas-lighting-heating-set-payments-signs-vector-373009613.jpg" alt="" />
                            </div>
                            <div className="detail">
                                <p><b>Utilities</b></p>
                                <p className="para">{post.postDetail.utilities}</p>
                            </div>
                        </div>
                        <div className="things">
                            <div className="image">
                                <img src="https://cdn-icons-png.flaticon.com/512/5930/5930063.png" alt="" />
                            </div>
                            <div className="detail">
                                <p><b>Pet Policy</b></p>
                                <p className="para">{post.postDetail.pet}</p>
                            </div>
                        </div>
                        <div className="things">
                            <div className="image">
                                <img src="https://cdn-icons-png.flaticon.com/512/10384/10384161.png" alt="" />
                            </div>
                            <div className="detail">
                                <p><b>Income Policy </b></p>
                                <p className="para">Must have greater than ${post.postDetail.income} income</p>
                            </div>
                        </div>
                    </div>
                    <p className="title">Room Sizes</p>
                    <div className="sizes">
                        <div className="home">
                            <div className="image">
                                <img src="https://studyelectrical.com/wp-content/uploads/2024/02/what-is-measurement.png" alt="" />
                            </div>
                            <div className="details">
                                <p>{post.postDetail.size}</p>
                            </div>
                        </div>
                        <div className="home">
                            <div className="image">
                                <BedOutlinedIcon />
                            </div>
                            <div className="details">
                                <p>{post.bedroom} Bedrooms </p>
                            </div>
                        </div>
                        <div className="home">
                            <div className="image">
                                <BathtubOutlinedIcon />
                            </div>
                            <div className="details">
                                <p>{post.bathroom} Bathrooms</p>
                            </div>
                        </div>
                        
                    </div>
                    <p className="title">Nearby Places</p>
                    <div className="places">
                        <div className="home">
                            <div className="image">
                                <SchoolOutlinedIcon style={{color: "E9D484"}}/>
                            </div>
                            <div className="details">
                                <p><b>School</b></p>
                                <p className="distance">{post.postDetail.school} kms away</p>
                            </div>
                        </div>
                        <div className="home">
                            <div className="image">
                                <DirectionsBusFilledOutlinedIcon style={{color: "E9D484"}}/>
                            </div>
                            <div className="details">
                                <p><b>Bus</b></p>
                                <p className="distance">{post.postDetail.bus} kms away</p>
                            </div>
                        </div>
                        <div className="home">
                            <div className="image">
                                <RestaurantOutlinedIcon  style={{color: "E9D484"}}/>
                            </div>
                            <div className="details">
                                <p><b>Restaurant</b></p>
                                <p className="distance">{post.postDetail.restaurant} kms away</p>
                            </div>
                        </div>
                    </div>
                    <p className="title">Location</p>
                    <div className="mapContainer">
                        <Map items={[post]}/>
                    </div>
                    <div className="buttons">
                        <button><MessageOutlinedIcon /> Send a Message</button>
                        <button onClick={handleSave} 
                        style={{background:saved ? "#E9D484" : "white"}}>
                            <TurnedInNotOutlinedIcon />{saved ? "Place Saved" : "Save this Place"}</button>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default SinglePage;