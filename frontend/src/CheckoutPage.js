import React, { useState, useEffect } from "react";
import { Form, Button, Container, Alert } from "react-bootstrap";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";
import backgroundImage from 'C:/Users/User/OneDrive/Υπολογιστής/Subjects/7o ΕΞΑΜΗΝΟ/Ειδικά Θέματα Τεχνολογίας Λογισμικού/AthleticShop-1/frontend/src/pics/minimalist-gray-f8tfvmsugbfylndq.jpg';


function CheckoutPage() {
  const { cart } = useCart();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (cart.length === 0) {
      navigate("/cart");
    }
  }, [cart, navigate]);
  
  const [customer, setCustomer] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    paymentMethod: "cash",
    cardNumber: "",
    expiryDate: "",
    cvv: ""
  });
  
  const [orderSuccess, setOrderSuccess] = useState(false);
  const orderTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalWithFees = customer.paymentMethod === "cash" ? orderTotal + 3 : orderTotal;

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderSuccess(true);
    setTimeout(() => navigate("/"), 3000); // Ανακατεύθυνση μετά από 3 δευτερόλεπτα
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

            

    <Container>
      <h2>Ολοκλήρωση Παραγγελίας</h2>
      {orderSuccess && (
        <Alert variant="success">
          Η παραγγελία σας ολοκληρώθηκε με επιτυχία!
        </Alert>
      )}
      <Form onSubmit={handleSubmit}>
        <Form.Group>
          <Form.Label>Όνομα</Form.Label>
          <Form.Control type="text" name="firstName" required onChange={handleChange} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Επώνυμο</Form.Label>
          <Form.Control type="text" name="lastName" required onChange={handleChange} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Τηλέφωνο</Form.Label>
          <Form.Control type="text" name="phone" required onChange={handleChange} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" name="email" required onChange={handleChange} />
        </Form.Group>
        <Form.Group>
          <Form.Label>Διεύθυνση</Form.Label>
          <Form.Control type="text" name="address" required onChange={handleChange} />
        </Form.Group>
        
        <Form.Group>
          <Form.Label>Τρόπος Πληρωμής</Form.Label>
          <Form.Select name="paymentMethod" onChange={handleChange}>
            <option value="cash">Αντικαταβολή (+3€)</option>
            <option value="card">Πληρωμή με Κάρτα</option>
          </Form.Select>
        </Form.Group>
        
        {customer.paymentMethod === "card" && (
          <>
            <Form.Group>
              <Form.Label>Αριθμός Κάρτας</Form.Label>
              <Form.Control type="text" name="cardNumber" required onChange={handleChange} />
            </Form.Group>
            <Form.Group>
              <Form.Label>Ημερομηνία Λήξης</Form.Label>
              <Form.Control type="text" name="expiryDate" required onChange={handleChange} />
            </Form.Group>
            <Form.Group>
              <Form.Label>CVV</Form.Label>
              <Form.Control type="text" name="cvv" required onChange={handleChange} />
            </Form.Group>
          </>
        )}
        
        <div style={{ textAlign: "right", marginTop: "20px" }}>
          <h4>Συνολικό Ποσό Πληρωμής: {totalWithFees.toFixed(2)} €</h4>
        </div>
        
        <Button variant="success" type="submit">Υποβολή Παραγγελίας</Button>
      </Form>
    </Container>
    </div>
  );
}

export default CheckoutPage;
