import { useState } from "react";
import "./SearchBar.scss";
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { Link } from "react-router-dom";

const SearchBar = () =>{

    const [active,setActive] = useState("buy");
    const [query,setQuery] = useState({
        type: "buy",
        city: "",
        minPrice: "",
        maxPrice: "",
    }); 

    const handleChange = (e) => {
        setQuery((prevValue) => ({...prevValue,[e.target.name]:e.target.value}));
    }
    
    return (
        <div className="searchbar">
            <div className="type">
                <div className="buy">
                    <button onClick={()=>setActive("buy")} className={active === "buy" ? "active" : ""}>Buy</button>
                </div>
                <div className="rent">
                    <button onClick={()=>setActive("rent")} className={active === "rent" ? "active" : ""}>Rent</button>
                </div>
            </div>
            <form action="get">
                <input type="text" name="city" placeholder="City Location" onChange={handleChange}/>
                <input type="number" placeholder="Min Price" min={0} max={10000000} name="minPrice" onChange={handleChange} />
                <input type="number" placeholder="Max Price" min={0} max={10000000} name="maxPrice" onChange={handleChange} />
                <Link to={`/list?type=${active}&city=${query.city}&minPrice=${query.minPrice}&maxPrice=${query.maxPrice}`}>
                    <button><SearchOutlinedIcon style={{fontSize:"40px"}}/></button>
                </Link>
            </form>
        </div>
    )
}

export default SearchBar;