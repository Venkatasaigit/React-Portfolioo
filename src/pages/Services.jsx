import { FaMobileAlt, FaServer, FaDatabase } from "react-icons/fa";

const services = [
  {
    id: 1,
    icon: <FaDatabase />,
    title: "Web Development",
    description: "Building modern and responsive websites.",
  },
  {
    id: 2,
    icon: <FaMobileAlt />,
    title: "Mobile Apps",
    description: "Creating Android and iOS applications.",
  },
  {
    id: 3,
    icon: <FaServer />,
    title: "Backend APIs",
    description: "Developing secure and scalable APIs.",
  },
  {
    id: 4,
    icon: <FaDatabase />,
    title: "Database Management",
    description:
      "Managing and optimizing databases for better performance.",
  },
];

function Services() {
  return (
    <div className="services-page">
      <h1>Our Services</h1>

      <div className="services-container">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <div className="service-icon">
              {service.icon}
            </div>

            <h2>{service.title}</h2>

            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;