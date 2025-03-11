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
import ExampleCarouselImage1 from './pics/andriko_fouter_2.png';
import ExampleCarouselImage2 from './pics/ginekeia_papoutsia_1.png';
import ExampleCarouselImage3 from './pics/Screenshot_2025-02-24_194709.jpg';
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
          <Nav className="me-auto">
            <NavDropdown
              id="nav-dropdown-dark-example"
              title="Mens"
              menuVariant="dark"
            >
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
            <NavDropdown
              id="nav-dropdown-dark-example"
              title="Womens"
              menuVariant="dark"
            >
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
            <NavDropdown
              id="nav-dropdown-dark-example"
              title="Kids"
              menuVariant="dark"
            >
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

          {/* Όνομα του site στο κέντρο */}
          <Navbar.Brand
            as={Link}
            to="/Home"
            className="mx-auto"
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              position: "relative",
              right: "120px",
              color: "#059212",
            }}
          >
            ATHLETIC SHOP
          </Navbar.Brand>

          {/* Δεξιά κουμπιά */}
          <div className="d-flex">
            {/* Αν ο χρήστης δεν είναι συνδεδεμένος, εμφανίζεται το κουμπί Login / Sign Up */}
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
              // Αν ο χρήστης είναι συνδεδεμένος, εμφανίζεται το κουμπί Logout
              <Button
                variant="danger"
                style={{ marginRight: "10px", backgroundColor: "#2F4F4F" }}
                onClick={handleLogout}
              >
                Logout
              </Button>
            )}

            {/* Αν ο χρήστης είναι συνδεδεμένος, εμφανίζεται το κουμπί καλαθιού */}
            {isAuthenticated && (
              <Button
                variant="success"
                style={{ marginRight: "10px", backgroundColor: "#2F4F4F" }}
                onClick={() => navigate("/cart")} // Ανακατεύθυνση στο καλάθι
              >
                🛒
              </Button>
            )}

            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button variant="outline-success">Search</Button>
            </Form>
          </div>
        </Container>
      </Navbar>

      <Container 
  className="mt-5 d-flex justify-content-center align-items-center"
  style={{ minHeight: "80vh" }} // Ελάχιστο ύψος για κεντράρισμα
>
  <Row className="w-100 justify-content-center">
    <Col md={4} className="d-flex justify-content-center">
      <Carousel style={{ width: "100%", height: "500px" }}>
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
            alt="Slide 2" 
            style={{ height: "500px", objectFit: "contain" }}
          />
        </Carousel.Item>
        <Carousel.Item>
          <img 
            className="d-block w-100" 
            src={ExampleCarouselImage1} 
            alt="Slide 2" 
            style={{ height: "500px", objectFit: "contain" }}
          />
        </Carousel.Item>
      </Carousel>
    </Col>
    <Col md={4} className="d-flex justify-content-center">
      <Carousel style={{ width: "100%", height: "500px" }}>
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
            alt="Slide 2" 
            style={{ height: "500px", objectFit: "contain" }}
          />
        </Carousel.Item>
        <Carousel.Item>
          <img 
            className="d-block w-100" 
            src={ExampleCarouselImage1} 
            alt="Slide 2" 
            style={{ height: "500px", objectFit: "contain" }}
          />
        </Carousel.Item>
      </Carousel>
    </Col>
    <Col md={4} className="d-flex justify-content-center">
      <Carousel style={{ width: "100%", height: "500px" }}>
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
            alt="Slide 2" 
            style={{ height: "500px", objectFit: "contain" }}
          />
        </Carousel.Item>
        <Carousel.Item>
          <img 
            className="d-block w-100" 
            src={ExampleCarouselImage1} 
            alt="Slide 2" 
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
