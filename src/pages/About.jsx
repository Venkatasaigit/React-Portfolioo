import { FaUserGraduate, FaCode, FaLightbulb } from "react-icons/fa";

function About() {
  return (
    <section className="about">

      <h1>About TechSoft</h1>

      <p className="about-text">
        TechSoft is a technology solutions company focused on creating
        modern, scalable, and innovative digital solutions.
      </p> 

      <div className="about-cards">

        <div className="about-card">
          <FaCode />
          <h3>Expert Developers</h3>
          <p>We build high quality software solutions.</p>
        </div>

        <div className="about-card">
          <FaLightbulb />
          <h3>Innovative Ideas</h3>
          <p>We transform ideas into digital products.</p>
        </div>

        <div className="about-card">
          <FaUserGraduate />
          <h3>Skilled Team</h3>
          <p>Our team continuously improves skills.</p>
        </div>

      </div>

    </section>
  );
}

export default About;