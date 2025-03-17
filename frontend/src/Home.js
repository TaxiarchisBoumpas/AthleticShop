import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import React, { useEffect, useCallback, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage1 from './pics/andriko_fouter.png';
import ExampleCarouselImage2 from './pics/andrika_gualia_1.jpg';
import ExampleCarouselImage3 from './pics/andrika_pap_2.jpg';
import ExampleCarouselImage4 from './pics/gynaikeia_zaketa.jpg';
import ExampleCarouselImage5 from './pics/gynaikeia_pap_2.jpg';
import ExampleCarouselImage6 from './pics/gynaikeia_gualia.jpg';
import ExampleCarouselImage7 from './pics/paidiki_zaketa.jpg';
import ExampleCarouselImage8 from './pics/paidika_football.jpg';
import ExampleCarouselImage9 from './pics/paidika_gualia.jpg';
import backgroundImage from './pics/minimalist-gray-f8tfvmsugbfylndq.jpg';
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col'; 

function Home() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Memoize handleAuth using useCallback
  const handleAuth = useCallback(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setIsAuthenticated(false);
      return;
    }

    axios.get("http://localhost:8081/checkauth", {
      headers: { "access-token": token }
    })
    .then(res => {
      if (!res.data.auth) {
        localStorage.removeItem("token");
        setIsAuthenticated(false);
      } else {
        setIsAuthenticated(true);
      }
    })
    .catch(err => {
      console.error("Authentication error:", err);
      localStorage.removeItem("token");
      setIsAuthenticated(false);
    });
  }, []);

  // Use useEffect with handleAuth in the dependency array
  useEffect(() => {
    handleAuth();
  }, [handleAuth]);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    navigate("/"); // Redirect to Home or Login
  };

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <Navbar variant="dark" bg="dark" expand="lg">
        <Container fluid>
          {/* Αριστερά Κατηγορίες */}
          <Nav className="me-auto">
            <NavDropdown title="Mens" menuVariant="dark">
              <NavDropdown.Item as={Link} to="/ClothingMen">
                Clothing
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/ShoesMen">
                Shoes
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/AccessoriesMen">
                Accessories
              </NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Womens" menuVariant="dark">
              <NavDropdown.Item as={Link} to="/ClothingWomen">
                Clothing
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/ShoesWomen">
                Shoes
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/AccessoriesWomen">
                Accessories
              </NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Kids" menuVariant="dark">
              <NavDropdown.Item as={Link} to="/ClothingKids">
                Clothing
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/ShoesKids">
                Shoes
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/AccessoriesKids">
                Accessories
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>

          {/* Κεντραρισμένο όνομα του site */}
          <Navbar.Brand
            as={Link}
            to="/"
            className="position-absolute start-50 translate-middle-x"
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              color: "#059212",
            }}
          >
            ATHLETIC SHOP
          </Navbar.Brand>

          {/* Δεξιά κουμπιά */}
          <div className="d-flex">
            {!isAuthenticated ? (
              <Link to="/Login">
                <Button
                  variant="success"
                  style={{ marginRight: "10px", backgroundColor: "#2F4F4F" }}
                >
                  Login / Sign Up
                </Button>
              </Link>
            ) : (
              <Button
                variant="danger"
                style={{ marginRight: "10px", backgroundColor: "#2F4F4F" }}
                onClick={handleLogout}
              >
                Logout
              </Button>
            )}

            {isAuthenticated && (
              <Button
                variant="success"
                style={{ marginRight: "10px", backgroundColor: "#2F4F4F" }}
                onClick={() => navigate("/cart")}
              >
                🛒
              </Button>
            )}
          </div>
        </Container>
      </Navbar>

      <Container
        className="mt-5 d-flex justify-content-center align-items-center"
        style={{ minHeight: "80vh" }} // Ελάχιστο ύψος για κεντράρισμα
      >
        <Row className="w-100 justify-content-center">
          <Col md={4} className="d-flex flex-column align-items-center">
            <h3>Ανδρικά</h3>
            <Carousel style={{ width: "100%", height: "500px" }}>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={ExampleCarouselImage1}
                  alt="Slide 1"
                  style={{ height: "500px", objectFit: "contain" }}
                />
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={ExampleCarouselImage2}
                  alt="Slide 2"
                  style={{ height: "500px", objectFit: "contain" }}
                />
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={ExampleCarouselImage3}
                  alt="Slide 3"
                  style={{ height: "500px", objectFit: "contain" }}
                />
              </Carousel.Item>
            </Carousel>
          </Col>

          <Col md={4} className="d-flex flex-column align-items-center">
            <h3>Γυναικεία</h3>
            <Carousel style={{ width: "100%", height: "500px" }}>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={ExampleCarouselImage4}
                  alt="Slide 1"
                  style={{ height: "500px", objectFit: "contain" }}
                />
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={ExampleCarouselImage5}
                  alt="Slide 2"
                  style={{ height: "500px", objectFit: "contain" }}
                />
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={ExampleCarouselImage6}
                  alt="Slide 3"
                  style={{ height: "500px", objectFit: "contain" }}
                />
              </Carousel.Item>
            </Carousel>
          </Col>

          <Col md={4} className="d-flex flex-column align-items-center">
            <h3>Παιδικά</h3>
            <Carousel style={{ width: "100%", height: "500px" }}>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={ExampleCarouselImage7}
                  alt="Slide 1"
                  style={{ height: "500px", objectFit: "contain" }}
                />
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={ExampleCarouselImage8}
                  alt="Slide 2"
                  style={{ height: "500px", objectFit: "contain" }}
                />
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={ExampleCarouselImage9}
                  alt="Slide 3"
                  style={{ height: "500px", objectFit: "contain" }}
                />
              </Carousel.Item>
            </Carousel>
          </Col>
        </Row>
      </Container>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "20px",
          gap: "15px", // Απόσταση μεταξύ των εικονιδίων
        }}
      >
        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebook size={30} color="#4267B2" />
        </a>
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram size={30} color="#C13584" />
        </a>
        <a
          href="https://www.twitter.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaTwitter size={30} color="#1DA1F2" />
        </a>
        <a
          href="https://www.tiktok.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaTiktok size={30} color="black" />
        </a>
      </div>
    </div>
  );
}

export default Home;
