import "./Slider.scss";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CloseIcon from '@mui/icons-material/Close';
import { useState } from "react";

const Slider = ({images}) =>{

    const [imageIndex,setImageIndex] = useState(null);

    const slide = (direction)=>{
        if(direction === "left"){
            if(imageIndex === 0){
                setImageIndex(images.length-1);
            }
            else{
                setImageIndex(imageIndex-1);
            }
        }
        else{
            if(imageIndex >= images.length-1){
                setImageIndex(0);
            }
            else{
                setImageIndex(imageIndex+1);
            }
        }
        

    }
    return (
        <div className="slider">
            {imageIndex !== null  && <div className="fullImage">
                <div className="arrow">
                    <ArrowBackIosIcon style={{color:"white", fontSize:'30px'}} onClick={() => slide("left")} />
                </div>
                <div className="imageConatainer">
                    <img src={images[imageIndex]} alt=""/>
                </div>
                <div className="arrow">
                    <ArrowForwardIosIcon style={{color:"white", fontSize:'30px'}} onClick={() => slide("right")}/>
                </div>
                <div className="close">
                    <CloseIcon style={{color:"white", fontSize:'30px'}} onClick={() => setImageIndex(null)}/>
                </div>
            </div>}
            <div className="bigImage">
                <img src={images[0]} alt="" onClick={() => setImageIndex(0)}/>
            </div>
            <div className="smallImage">
                {images.slice(1).map((image,index) =>(
                    <img src={image} key={index} alt="" onClick={() =>setImageIndex(index+1)}/>
                ))}
            </div>
        </div>
    )
}

export default Slider;