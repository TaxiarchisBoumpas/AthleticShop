import React, { useState } from "react";
import { Card, Button, InputGroup, Form } from "react-bootstrap";
import axios from "axios";

function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);

  console.log("Product Data:", product); // DEBUG: Δες αν το product έχει σωστά δεδομένα

  const addToCart = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Παρακαλώ συνδεθείτε πρώτα!");
      return;
    }

    axios
      .post(
        "http://localhost:8081/cart",
        { product_id: product.id, quantity },
        { headers: { "access-token": token } }
      )
      .then(() => alert("Προστέθηκε στο καλάθι!"))
      .catch((err) => console.error("Error adding to cart:", err));
  };

  return (
    <Card style={{ width: "18rem", margin: "10px" }}>
      <Card.Img variant="top" src={product.image} alt={product.name} />
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>{product.price} €</Card.Text>

        <InputGroup className="mb-3">
          <Button
            variant="outline-secondary"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            -
          </Button>
          <Form.Control
            type="number"
            value={quantity}
            readOnly
            style={{ textAlign: "center" }}
          />
          <Button
            variant="outline-secondary"
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </Button>
        </InputGroup>

        <Button variant="primary" onClick={addToCart}>
          Προσθήκη στο καλάθι
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
