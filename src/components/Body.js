import RestroCard from "./RestroCard";
import { useEffect, useState } from "react";
import SimmerComponent from './Simmer';
import { Link } from "react-router-dom";
const BodyComponent = () => {
  const [menuList1, setMenuList] = useState([]);
  const [filteredMenuList, setFilteredMenuList] = useState([]);
  const [searchText, setsearchText] = useState("");
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://corsproxy.io/https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.5508526&lng=73.9201835&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );
    const json = await data.json();
    console.log(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    setMenuList(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    setFilteredMenuList(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
  };

  if (menuList1?.length === 0) {
    return <SimmerComponent />;
  }

  return (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="searchBox"
            value={searchText}
            onChange={(e) => {
              setsearchText(e.target.value);
            }}
          />
          <button
            onClick={() => {
              const data = filteredMenuList.filter((menu) => {
                return menu.info.name.toLowerCase().includes(searchText.toLowerCase());
              });
              setMenuList(data);
            }}
          >
            Search
          </button>
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            const data = filteredMenuList.filter((menu) => menu.info.avgRating > 4.5);
            setMenuList(data);
          }}
        >
          Top Rated Restro
        </button>
      </div>
      <div className="res-container">
        {menuList1.map((menu) => (
          <Link to={"/restaurents/"+menu.info.id}><RestroCard key={menu.info.id} restData={menu} /></Link>
        ))}
      </div>
    </div>
  );
};

export default BodyComponent;