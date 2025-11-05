import SearchBar from "../../components/SeacrhBar/SearchBar";
import "./homePage.scss"

const HomePage = () =>{
    return (
        <div className="homepage">
            <div className="textContainer">
                <div className="wrapper">
                    <div className="heading">
                        <h1>Find Real estate and buy your dream home</h1>
                    </div>
                    <div className="desc">
                        <p>Real estate cannot be lost or stolen, nor can it be carried away. Purchased with common sense, paid for in full, and managed with reasonable care, it is about the safest investment in the world</p>
                    </div>
                    <SearchBar />
                    <div className="boxes">
                        <div className="experience">
                            <h2>20+</h2>
                            <p>Years of experience</p>
                        </div>
                        <div className="award">
                            <h2>100</h2>
                            <p>Awards Won</p>
                        </div>
                        <div className="property">
                            <h2>1000+</h2>
                            <p>Property ready</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="imgContainer">
                <img src="https://images.wydaily.com/wp-content/uploads/2023/08/blue-house-with-blue-roof-sky-background.jpg" alt="" />
            </div>
        </div>
    )
}

export default HomePage;