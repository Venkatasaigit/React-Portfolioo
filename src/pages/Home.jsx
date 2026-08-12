import {FaReact} from "react-icons/fa";
function Home() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Welcome to <span>TechSoft</span>
        </h1>

        <p>
          We provide innovative tech solutions to help your business 
          thrive in the digital age.
        </p>

        <button>
          Get Started
        </button>

      </div>

      <div className="hero-image">
        <img
          src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
          alt="Technology"
        />
      </div>

    </section>
  );
}

export default Home;