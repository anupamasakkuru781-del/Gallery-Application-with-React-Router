import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>Welcome to Travel Gallery</h1>

        <p>
          Explore beautiful destinations around India through our
          responsive gallery application built with React Router.
        </p>

        <Link to="/gallery">
          <button className="hero-btn">
            Explore Gallery
          </button>
        </Link>

      </div>

    </section>
  );
}

export default Home;