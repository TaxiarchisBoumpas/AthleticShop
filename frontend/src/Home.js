import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import React, { useEffect, useCallback } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import { Tooltip } from "react-bootstrap";
import Form from 'react-bootstrap/Form';
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage1 from  'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/andriko_fouter_2.png';
import ExampleCarouselImage2 from  'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/ginekeia_papoutsia_1.png';
import ExampleCarouselImage3 from  'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/Screenshot_2025-02-24_194709.jpg';
import backgroundImage from 'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/minimalist-gray-f8tfvmsugbfylndq.jpg';
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";



function Home() {
  useEffect(() => {
    console.log("🌍 Current URL:", window.location.href);
  }, []);
  

  useEffect(() => {
    console.log("🟢 Home component mounted!");
  }, []);
  const navigate = useNavigate();

  // Memoize handleAuth using useCallback
  const handleAuth = useCallback(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/Login");
      return;
    }

    axios.get("http://localhost:8081/checkauth", {
      headers: { "access-token": token }
    })
    .then(res => {
      if (!res.data.auth) {
        localStorage.removeItem("token");
        navigate("/Login");
      }
    })
    .catch(err => {
      localStorage.removeItem("token");
      navigate("/Login");
    });
  }, [navigate]); // Add navigate as a dependency

  // Use useEffect with handleAuth in the dependency array
  useEffect(() => {
    handleAuth();
  }, [handleAuth]); // Add handleAuth to the dependency array

  const renderTooltip = (props) => (
    <Tooltip {...props}>
      <Link to="/Login">Sign In / Sign Up</Link>
    </Tooltip>
  );

  const renderTooltip2 = (props) => (
    <Tooltip {...props}>
      {/* Tooltip content */}
    </Tooltip>
  );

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
            <OverlayTrigger
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip}
            >
              <Button
                variant="success"
                style={{ marginRight: "10px", backgroundColor: "#2F4F4F" }}
                href="/"
              >
                🗝️
              </Button>
            </OverlayTrigger>

            <OverlayTrigger
              placement="bottom"
              delay={{ show: 250, hide: 400 }}
              overlay={renderTooltip2}
            >
              <Button
                variant="success"
                style={{ marginRight: "10px", backgroundColor: "#2F4F4F" }}
                href="/"
              >
                🛒
              </Button>
            </OverlayTrigger>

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
        className="mt-5"
        style={{ height: "700px", overflow: "hidden" }}
      >
        <Carousel style={{ height: "700px" }}>
          <Carousel.Item>
            <img
              className="d-block w-100 "
              src={ExampleCarouselImage1}
              alt="First slide"
              style={{ height: "100%", objectFit: "contain" }}
            />
            <Carousel.Caption></Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src={ExampleCarouselImage2}
              alt="Second slide"
              style={{ height: "100%", objectFit: "contain" }}
            />
            <Carousel.Caption></Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src={ExampleCarouselImage3}
              alt="Third slide"
              style={{ objectFit: "contain" }}
            />
            <Carousel.Caption></Carousel.Caption>
          </Carousel.Item>
        </Carousel>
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
