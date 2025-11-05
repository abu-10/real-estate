import { useNavigate, useSearchParams } from "react-router-dom";
import "./filter.scss";
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { useState } from "react";

const Filter = () =>{

    const [searchParams] = useSearchParams();
    const [query,setQuery] = useState({
        city: searchParams.get("city") || "",
        type: searchParams.get("type") || "",
        property: searchParams.get("property") || "",
        minPrice: searchParams.get("minPrice") || 0,
        maxPrice: searchParams.get("maxPrice") || 1000000,
        bedroom: searchParams.get("bedroom") || 1,
    });

    const navigate = useNavigate();

    const handleChange = (e) =>{
        setQuery((prevValue) => ({...prevValue,[e.target.name]:e.target.value}));
    }

    const handleFilter = () =>{
        const queryString = new URLSearchParams(query).toString();
        navigate(`/list?${queryString}`);
    }
    
    return (
        <div className="filter">
            <p>Search results for <b>{searchParams.get("city")}</b></p>
            <div className="top">
                <div className="item">
                    <label htmlFor="city">Location</label>
                    <input type="text" id="city" name="city" placeholder="City Location" onChange={handleChange} defaultValue={query.city}/>
                </div>
            </div>
            <div className="bottom">
                <div className="item">
                    <label htmlFor="type">Type</label>
                    <select name="type" id="type"  onChange={handleChange} defaultValue={query.type}>
                        <option value="">Any</option>
                        <option value="buy">Buy</option>
                        <option value="rent">Rent</option>
                    </select>
                </div>
                <div className="item">
                    <label htmlFor="property">Property</label>
                    <select name="property" id="property"  onChange={handleChange} defaultValue={query.property}>
                        <option value="">Any</option>
                        <option value="apartment">Apartment</option>
                        <option value="house">House</option>
                        <option value="land">Land</option>
                    </select>
                </div>
                <div className="item">
                    <label htmlFor="minPrice">Min Price</label>
                    <input type="number" id="minPrice" name="minPrice" placeholder="Any" min={0}  onChange={handleChange} defaultValue={query.minPrice}/>
                </div>
                <div className="item">
                    <label htmlFor="maxPrice">Max Price</label>
                    <input type="number" id="maxPrice" name="maxPrice" placeholder="Any"  onChange={handleChange} defaultValue={query.maxPrice} />
                </div>
                <div className="item">
                    <label htmlFor="bedroom">Bedroom</label>
                    <input type="text" id="bedroom" name="bedroom" placeholder="Any"  onChange={handleChange} defaultValue={query.bedroom} />
                </div>
                <button onClick={handleFilter}><SearchOutlinedIcon /></button>
            </div>
        </div>
    )
}

export default Filter;