import React from "react";
import { ScrollView, View } from "react-native";
import Card from "../components/Cards";

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A personal website to showcase my projects",
    //   image: require("../assets/profile.jpg"),
    },
    {
      title: "MERN Blog",
      description: "A blog platform built with MERN stack",
    //   image: require("../assets/profile.jpg"),
    },
  ];

  return (
    <ScrollView style={{ padding: 20 }}>
      {projects.map((project, index) => (
        <Card
          key={index}
          title={project.title}
          description={project.description}
          image={project.image}
        />
      ))}
    </ScrollView>
  );
}
