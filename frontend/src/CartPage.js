import React, { useEffect, useState } from "react";
import { Table, Button, InputGroup, Form } from "react-bootstrap";
import axios from "axios";

function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios.get("http://localhost:8081/api/cart", {
      headers: { "access-token": token } }
    )
    .then(res => setCartItems(res.data))
    .catch(err => console.error(err));
  }, []);

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) return;

    const token = localStorage.getItem("token");
    axios.put(
      `http://localhost:8081/api/cart/${productId}`,
      { quantity: newQuantity },
      { headers: { "access-token": token } }
    )
    .then(() => {
      setCartItems(items => 
        items.map(item => 
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    })
    .catch(err => console.error(err));
  };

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
          {cartItems.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.price} €</td>
              <td>
                <InputGroup style={{ width: "130px" }}>
                  <Button variant="outline-secondary" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                  <Form.Control type="number" value={item.quantity} onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))} />
                  <Button variant="outline-secondary" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                </InputGroup>
              </td>
              <td>{(item.price * item.quantity).toFixed(2)} €</td>
              <td>
                <Button variant="danger" onClick={() => updateQuantity(item.id, 0)}>Διαγραφή</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      
      <div style={{ textAlign: "right", marginTop: "20px" }}>
        <h4>
          Συνολικό Ποσό: {cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)} €
        </h4>
        <Button variant="success" size="lg">Ολοκλήρωση Παραγγελίας</Button>
      </div>
    </div>
  );
}

export default CartPage;