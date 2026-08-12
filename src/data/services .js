import React from "react";

const services = [
  {
    id: 1,
    title: "Web Development",
    description: "Building modern and responsive websites.",
  },
  {
    id: 2,
    title: "Mobile Apps",
    description: "Creating Android and iOS applications.",
  },
  {
    id: 3,
    title: "Backend APIs",
    description: "Developing secure and scalable APIs.",
  },
  {
    id: 4,
    title: "Database Management",
    description: "Designing and managing efficient databases.",
  },
  {
    id: 5,
    title: "UI/UX Design",
    description: "Creating simple and user-friendly interfaces.",
  },
  {
    id: 6,
    title: "Cloud Services",
    description: "Deploying applications using modern cloud platforms.",
  },
];

function Services() {
  return (
    <div className="services-page">
      <h1>Our Services</h1>

      <div className="services-container">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;