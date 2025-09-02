import Navbar from "./../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function Home() {
  return (
    <>
      <Navbar />
      {/* <h1 style="text-align: center; color:blue">Home page</h1> */}
      <h1 style={{ textAlign: "center", color: "pink" }}>
      Home page
      </h1>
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

export default Home;
