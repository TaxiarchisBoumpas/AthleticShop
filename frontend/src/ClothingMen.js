import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Container,
  Nav,
  Navbar,
  NavDropdown,
  Button,
  OverlayTrigger,
  Tooltip,
  Form,
  Row,
  Col,
} from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";
import ProductCard from "./ProductCard"; // Εισαγωγή του νέου component
import backgroundImage from "C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/minimalist-gray-f8tfvmsugbfylndq.jpg";

function ClothingMen() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  // Έλεγχος αυθεντικοποίησης
  const handleAuth = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    axios
      .get("http://localhost:8081/checkauth", {
        headers: { "access-token": token },
      })
      .then((res) => {
        if (!res.data.auth) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      })
      .catch((err) => {
        localStorage.removeItem("token");
        navigate("/login");
      });
  };

  // Ανάκτηση προϊόντων
  useEffect(() => {
    axios
      .get("http://localhost:8081/api/products?category=men_clothing")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Tooltips
  const renderTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      <Link to="/login">Sign In / Sign Up</Link>
    </Tooltip>
  );

  const renderTooltip2 = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      Shopping Cart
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
      {/* Navbar */}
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

          <Navbar.Brand
            as={Link}
            to="/"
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
                href="/cart"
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

      {/* Προϊόντα */}
      <Container className="mt-4">
        <Row className="justify-content-center g-4">
          {products.map((product) => (
            <Col md={4} key={product.id}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      </Container>

      {/* Social Media Icons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "20px",
          gap: "15px",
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

export default ClothingMen;
