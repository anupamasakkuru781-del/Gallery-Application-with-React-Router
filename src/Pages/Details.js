import { useParams, Link } from "react-router-dom";
import places from "../data";

function Details() {

  const { id } = useParams();

  const place = places.find(
    (item) => item.id === Number(id)
  );

  if (!place) {
    return <h2>Place Not Found</h2>;
  }

  return (

    <div className="details">

      <img
        src={place.image}
        alt={place.title}
      />

      <h1>{place.title}</h1>

      <p>{place.details}</p>

      <div className="info">

        <h2>Additional Information</h2>

        <ul>

          <li>📍 Best Time to Visit : October - February</li>

          <li>🍽 Famous Food : Local Cuisine</li>

          <li>🏨 Hotels Available</li>

          <li>🚗 Easy Transportation</li>

          <li>📸 Perfect Photography Spot</li>

        </ul>

      </div>

      <Link to="/gallery">
        <button>← Back to Gallery</button>
      </Link>

    </div>

  );
}

export default Details;