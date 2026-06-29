import { IMAGE_PATH } from "../utils/constant";
const RestroCard = (props) => {
  const { restData } = props;
  return (
    <div className="restro-card">
      <img
        className="restro-card-image"
        src={IMAGE_PATH + restData.info.cloudinaryImageId}
      />
      <h3>{restData.info.name}</h3>
      <h4 className="cuisines">{restData.info.cuisines.join(",")}</h4>
      <h4>{restData.info.avgRating}</h4>
      <h4>{restData.info.costForTwo}</h4>
    </div>
  );
};

export default RestroCard;
