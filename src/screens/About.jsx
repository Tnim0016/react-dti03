import React from "react";
import Navbar from "./../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function About() {
  return (
    <>
      <Navbar />
      <h1 style={{ textAlign: "center", color: "pink" }}>About page</h1>
      <hr />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, possimus
        reiciendis nesciunt doloribus veniam sed cupiditate dolor atque aliquid
        quod perspiciatis dignissimos iste fugit cumque fuga dolorum? Assumenda,
        ullam laborum.
      </p>
      <Footer />
    </>
  );
}

export default About;
