import React, { useEffect } from "react";
import { Table, Button, InputGroup, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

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

  return (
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
              <td colSpan="5" style={{ textAlign: "center" }}>
                Το καλάθι σας είναι άδειο.
              </td>
            </tr>
          ) : (
            cart.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.price} €</td>
                <td>
                  <InputGroup style={{ width: "130px" }}>
                    <Button
                      variant="outline-secondary"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </Button>
                    <Form.Control
                      type="number"
                      value={item.quantity}
                      min="1"
                      onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value))}
                    />
                    <Button
                      variant="outline-secondary"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </Button>
                  </InputGroup>
                </td>
                <td>{(item.price * item.quantity).toFixed(2)} €</td>
                <td>
                  <Button variant="danger" onClick={() => handleRemoveFromCart(item.id)}>
                    Διαγραφή
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      <div style={{ textAlign: "right", marginTop: "20px" }}>
        <h4>
          Συνολικό Ποσό: {totalCost.toFixed(2)} €
        </h4>
        <Button variant="success" size="lg">
          Ολοκλήρωση Παραγγελίας
        </Button>
      </div>
    </div>
  );
}

export default CartPage;
