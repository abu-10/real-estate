import { Link } from "react-router-dom";
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import BedOutlinedIcon from '@mui/icons-material/BedOutlined';
import BathtubOutlinedIcon from '@mui/icons-material/BathtubOutlined';
import TurnedInNotOutlinedIcon from '@mui/icons-material/TurnedInNotOutlined';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';
import "./Card.scss";

const Card = ({item}) =>{
    return (
        <div className="card">
            <Link to={`/${item.id}`} className="imgContainer">
                <img src={item.images[0]} alt="" />
            </Link>
            <div className="textContainer">
                <Link to={`/${item.id}`}><div className="name">
                    <h3>{item.title}</h3>
                </div>
                </Link>
                <div className="address">
                    <LocationOnOutlinedIcon />
                    <span>{item.address}</span>
                </div>
                <div className="price">
                    <span>${item.price}</span>
                </div>
                <div className="bottom">
                    <div className="right">
                    <div className="bedrooms">
                        <BedOutlinedIcon />
                        <span>{item.bedroom} bedroom</span>
                    </div>
                    <div className="bathrooms">
                        <BathtubOutlinedIcon />
                        <span>{item.bathroom} bathroom</span>
                    </div>
                    </div>
                    <div className="left">
                        <button><TurnedInNotOutlinedIcon /></button>
                        <button><ChatOutlinedIcon /></button>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Card;