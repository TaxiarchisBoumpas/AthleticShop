import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';
import Form from 'react-bootstrap/Form';
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import backgroundImage from 'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/minimalist-gray-f8tfvmsugbfylndq.jpg';

function ClothingMen() {
  const [products, setProducts] = useState([]);

  // Φόρτωση προϊόντων από το backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:3000/products");
        setProducts(response.data);
        console.log("Προϊόντα:", response.data);

      } catch (error) {
        console.error("Σφάλμα κατά τη φόρτωση των προϊόντων:", error);
      }
    };

    fetchProducts();
  }, []);

  const renderTooltip = (props) => (
    <Tooltip id="button-tooltip" {...props}>
      Sign In / Sign Up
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
      <Navbar variant="dark" bg="dark" expand="lg">
        <Container fluid>
          <Nav className="me-auto">
            <NavDropdown title="Mens" menuVariant="dark">
              <NavDropdown.Item as={Link} to="/ClothingMen">Clothing</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/ShoesMen">Shoes</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/AccessoriesMen">Accessories</NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Navbar.Brand as={Link} to="/" className="mx-auto" style={{ color: "#059212" }}>
            ATHLETIC SHOP
          </Navbar.Brand>
          <div className="d-flex">
            <OverlayTrigger placement="bottom" overlay={renderTooltip}>
              <Button variant="success" href="/">🗝️</Button>
            </OverlayTrigger>
            <OverlayTrigger placement="bottom" overlay={renderTooltip2}>
              <Button variant="success" href="/">🛒</Button>
            </OverlayTrigger>
          </div>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <h2 className="text-center mb-4">Ανδρικά Ρούχα</h2>
        <Row className="justify-content-center g-4">
          {products.map((product) => (
            <Col md={4} key={product.id}>
              <Card style={{ width: "100%", height: "auto" }} className="shadow">
                <Card.Img
                  variant="top"
                  src={`/images/${product.image}`}
                  alt={product.name}
                  style={{ maxHeight: "300px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>{product.description}</Card.Text>
                  <Card.Text className="text-success font-weight-bold">{product.price}€</Card.Text>
                  <Button variant="primary">Προσθήκη στο Καλάθι</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px", gap: "15px" }}>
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

export default ClothingMen;
