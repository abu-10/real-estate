import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { Link } from "react-router-dom";
import "./Pin.scss";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const Pin = ({item}) =>{
    return (
        <Marker position={[item.latitude,item.longitude]}>
            <Popup >
                <div className="popupContainer">
                <div className="imageConatiner">
                    <img src={item.images[0]} alt="" />
                </div>
                <div className="textContainer">
                    <Link to={`/${item.id}`}>{item.title}</Link>
                    <span>{item.bedRooms} Bedroom</span>
                    <span><b>${item.price}</b></span>
                </div>
                </div>
            </Popup>
        </Marker>

    )
}

export default Pin;