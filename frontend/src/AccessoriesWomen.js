import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";
import { useCart } from './CartContext';
import backgroundImage from 'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/minimalist-gray-f8tfvmsugbfylndq.jpg';

// Εισαγωγή για Row, Col, Card από το react-bootstrap
import { Row, Col, Card } from 'react-bootstrap';

function AccessoriesWomen() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const { addToCart, cart } = useCart();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:8081/products", {
          params: { category: "AccessoriesWomen" },  // Περνάμε την κατηγορία στην αίτηση
        });
        setProducts(response.data);
        console.log("📦 Προϊόντα:", response.data);
      } catch (error) {
        console.error("❌ Σφάλμα κατά τη φόρτωση των προϊόντων:", error);
      }
    };
    fetchProducts();
  }, []);
  

  // Handle authentication status
  const handleAuth = () => {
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
  };

  useEffect(() => {
    handleAuth();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    navigate("/"); // Ανακατεύθυνση στο Home ή Login
  };

  const handleAddToCart = (product) => {
    console.log("🟢 Προσθήκη στο καλάθι:", product);
    addToCart(product);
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

      {/* Προϊόντα */}
      <Container className="mt-4">
        <h2 className="text-center mb-4">Ανδρικά Αξεσουάρ</h2>
        <Row className="justify-content-center g-4">
          {products.map((product) => (
            <Col md={4} key={product.id}>
              <Card style={{ width: "100%", height: "auto" }} className="shadow">
                <Card.Img
                  variant="top"
                  src={`http://localhost/${product.image}`}
                  alt={product.name}
                  style={{ maxHeight: "300px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>{product.description}</Card.Text>
                  <Card.Text className="text-success font-weight-bold">{product.price}€</Card.Text>
                  <Button variant="primary" onClick={() => handleAddToCart(product)}>
                    Προσθήκη στο Καλάθι
                  </Button>
                </Card.Body>
              </Card>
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
        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
          <FaFacebook size={30} color="#4267B2" />
        </a>
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
          <FaInstagram size={30} color="#C13584" />
        </a>
        <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
          <FaTwitter size={30} color="#1DA1F2" />
        </a>
        <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer">
          <FaTiktok size={30} color="black" />
        </a>
      </div>
    </div>
  );
}

export default AccessoriesWomen;
