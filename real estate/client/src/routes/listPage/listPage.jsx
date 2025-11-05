import { useLoaderData } from "react-router-dom";
import Card from "../../components/Card/Card";
import Filter from "../../components/filter/filter";
import Map from "../../components/Map/Map";
import {listData} from "../../lib/dummydata";
import "./listPage.scss";

const ListPage = () =>{

    const posts = useLoaderData();

    return (
        <div className="listpage">
            <div className="listContainer">
                <Filter />
                {posts.map((item) => (
                    <Card key={item.id} item={item}/>
                ))}
            </div>
            <div className="mapContainer">
                <Map items={posts} />
            </div>
        </div>

    )
}

export default ListPage;