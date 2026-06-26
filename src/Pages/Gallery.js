import Card from "../Components/Card";
import places from "../data";

function Gallery() {
  return (
    <div className="gallery-page">

      <h1>Travel Gallery</h1>

      <p className="gallery-text">
        Explore India's most beautiful tourist destinations.
      </p>

      <div className="gallery">

        {places.map((place) => (
          <Card
            key={place.id}
            place={place}
          />
        ))}

      </div>

    </div>
  );
}

export default Gallery;