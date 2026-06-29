// import React, { useEffect } from "react";
// import { useParams } from "react-router";

// const RestroMenuComponent = () => {
//   const param = useParams();
//   console.log(param);
//   useEffect(() => {
//     fetchMenu();
//   },[]);

//  const fetchMenu = async () => {
//   try {
//     const response = await fetch(
//       "https://corsproxy.io/https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=18.5508526&lng=73.9201835&restaurantId=25462&catalog_qa=undefined&submitAction=ENTER"
//     );

//     if (!response.ok) {
//       throw new Error("Network response was not ok");
//     }

//     const data = await response.json(); // ✅ call only once
//     console.log(data);

//   } catch (error) {
//     console.error("Error:", error);
//   }
// };

//   return <div className="restro-menu">
//     <h1>Name of the Restaurent</h1>
//      <h2>Menu</h2>
//   </div>;
// };

// export default RestroMenuComponent;
