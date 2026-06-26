import { Link } from "react-router-dom";

function Card({ place }) {
  return (
    <div className="card">

      <img src={place.image} alt={place.title} />

      <div className="card-body">

        <span className="badge">Popular</span>

        <h2>{place.title}</h2>

        <p>{place.description}</p>

        <Link to={`/gallery/${place.id}`}>
          <button>View Details</button>
        </Link>

      </div>

    </div>
  );
}

export default Card;