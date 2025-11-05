import { useState, memo } from "react";
import { Link, useNavigate } from "react-router-dom";
import ReactQuill from "react-quill-new";
import UploadWidget from "../../components/uploadWidget/UploadWidget";
import "react-quill-new/dist/quill.snow.css";
import Request from "../../lib/Request";
import "./addpostpage.scss";

const AddPostPage = () => {
  const [inputs, setInputs] = useState({});
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");
  const [images, setImages] = useState([]);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setInputs((prevValue) => ({
      ...prevValue,
      [e.target.name]: e.target.value,
    }));
  };

  const handleDescChange = (value) => {
    setDesc(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const postData = {
      title: inputs.title,
      price: Number(inputs.price),
      address: inputs.address,
      city: inputs.city,
      bedroom: Number(inputs.bedroom),
      bathroom: Number(inputs.bathroom),
      latitude: Number(inputs.latitude),
      longitude: Number(inputs.longitude),
      type: inputs.type,
      property: inputs.property,
      images,
    };

    const postDetail = {
      desc,
      utilities: inputs.utility,
      pet: inputs.pet,
      income: Number(inputs.income),
      size: Number(inputs.size),
      school: parseFloat(inputs.school),
      bus: parseFloat(inputs.bus),
      restaurant: parseFloat(inputs.restaurant),
    };

    try {
      const res = await Request.post("/posts", { postData, postDetail }, { withCredentials: true });
      console.log("✅ Post created successfully!",res.data);
      navigate(`/${res.data.id}`);
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <div className="addpostpage">
      <div className="postContainer">
        <div className="wrapper">
          <h1>Add New Post</h1>
          <FormSection
            inputs={inputs}
            desc={desc}
            handleChange={handleChange}
            handleDescChange={handleDescChange}
            handleSubmit={handleSubmit}
            error={error}
          />
        </div>
      </div>

      <UploadSection images={images} setImages={setImages} />
    </div>
  );
};

export default AddPostPage;

const FormSection = memo(({ inputs, handleChange, handleDescChange, desc, handleSubmit, error }) => (
  <form onSubmit={handleSubmit}>
    <div className="enterDetails">
      {[
        { label: "Title", name: "title" },
        { label: "Price", name: "price" },
        { label: "Address", name: "address" },
        { label: "City", name: "city" },
        { label: "Bedrooms", name: "bedroom" },
        { label: "Bathrooms", name: "bathroom" },
        { label: "Latitude", name: "latitude" },
        { label: "Longitude", name: "longitude" },
        { label: "Income", name: "income" },
        { label: "Total Size (sqft)", name: "size"},
        { label: "School Distance (km)", name: "school" },
        { label: "Bus Stop Distance (km)", name: "bus" },
        { label: "Restaurant Distance (km)", name: "restaurant" },
      ].map((field) => (
        <div className="item" key={field.name}>
          <label htmlFor={field.name}>{field.label}</label>
          <input type="text" name={field.name} onChange={handleChange} />
        </div>
      ))}

      <div className="item">
        <label htmlFor="type">Type</label>
        <select name="type" onChange={handleChange}>
          <option value="">Any</option>
          <option value="buy">Buy</option>
          <option value="rent">Rent</option>
        </select>
      </div>

      <div className="item">
        <label htmlFor="property">Property</label>
        <select name="property" onChange={handleChange}>
          <option value="">Any</option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="land">Land</option>
        </select>
      </div>

      <div className="item">
        <label htmlFor="utility">Utility Policies</label>
        <input type="text" name="utility" onChange={handleChange} />
      </div>

      <div className="item">
        <label htmlFor="pet">Pet Policy</label>
        <select name="pet" onChange={handleChange}>
          <option value="allowed">Allowed</option>
          <option value="notallowed">Not Allowed</option>
        </select>
      </div>
    </div>

    <div className="descContainer">
      <label htmlFor="Description">Description</label>
      <ReactQuill theme="snow" className="descBox" onChange={handleDescChange} value={desc} />
    </div>

    {error && <span className="error">{error}</span>}

    <div className="submit">
        <button type="submit">Create Post</button>
    </div>
  </form>
));

const UploadSection = memo(({ images, setImages }) => (
  <div className="imageContainer">
    <div className="wrapper">
      <h3>Upload Post Images</h3>
      <UploadWidget
        folder="post_images"
        multiple={true}
        onUploadComplete={(url) => setImages((prev) => [...prev, url])}
      />
      <div className="imagePreview">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`post-${index}`}
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              margin: "5px",
              borderRadius: "8px",
            }}
          />
        ))}
      </div>
    </div>
  </div>
));


