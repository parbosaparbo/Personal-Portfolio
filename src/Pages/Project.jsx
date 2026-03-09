import React from "react";
import { motion } from "framer-motion";
import ProjectHeader from "../components/Projects-Component/ProjectHeader";
import ProjectsCard from "../components/Projects-Component/ProjectsCard";

import img1 from "../assets/profile.jpg"

const Project = () => {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Personal portfolio built with React.",
      image: img1,
    },
    {
      title: "Todo App",
      description: "Task manager using local storage.",
      image: "/images/project2.jpg",
    },
    {
      title: "Weather App",
      description: "Weather data using API.",
      image: "/images/project3.jpg",
    },
     {
      title: "Weather App",
      description: "Weather data using API.",
      image: "/images/project3.jpg",
    },
     {
      title: "Weather App",
      description: "Weather data using API.",
      image: "/images/project3.jpg",
    },
  ];

  return (
    <section id="projects">
      <motion.div className="md:py-10 bg-gray-950 ">
        <ProjectHeader />

        {/* projects cards */}
        <motion.div className="grid md:grid-cols-3  gap-10 px-5 py-10 md:px-20 lg:px-30 xl:px-40">
          {projects.map((project, index) => (
            <ProjectsCard
              key={index}
              title={project.title}
              description={project.description}
              image={project.image}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Project;
