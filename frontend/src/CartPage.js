import React, { useEffect, useState } from "react";
import { Table, Button, InputGroup, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import backgroundImage from 'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/minimalist-gray-f8tfvmsugbfylndq.jpg';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";



function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const handleUpdateQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    updateQuantity(productId, quantity);
  };

  const handleRemoveFromCart = (productId) => {
    removeFromCart(productId);
  };

  const totalCost = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const [products, setProducts] = useState([]);
    const { addToCart} = useCart();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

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
  
      {/* Εδώ είναι το καλάθι */}
      <div style={{ padding: "20px" }}>
        <h2>Το Καλάθι Μου</h2>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Προϊόν</th>
              <th>Τιμή</th>
              <th>Ποσότητα</th>
              <th>Σύνολο</th>
              <th>Ενέργειες</th>
            </tr>
          </thead>
          <tbody>
            {cart.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>Το καλάθι σας είναι άδειο.</td>
              </tr>
            ) : (
              cart.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.price} €</td>
                  <td>
                    <InputGroup style={{ width: "130px" }}>
                      <Button variant="outline-secondary" onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>-</Button>
                      <Form.Control
                        type="number"
                        value={item.quantity}
                        min="1"
                        onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value))}
                      />
                      <Button variant="outline-secondary" onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>+</Button>
                    </InputGroup>
                  </td>
                  <td>{(item.price * item.quantity).toFixed(2)} €</td>
                  <td>
                    <Button variant="danger" onClick={() => handleRemoveFromCart(item.id)}>Διαγραφή</Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
  
        <div style={{ textAlign: "right", marginTop: "20px" }}>
          <h4>Συνολικό Ποσό: {totalCost.toFixed(2)} €</h4>
          <Button variant="success" size="lg" onClick={() => navigate("/checkout")}>
            Ολοκλήρωση Παραγγελίας
          </Button>

        </div>
      </div>
    </div> // <--- Εδώ έκλεισα το αρχικό <div>
  );
}
export default CartPage;
