import React, { useEffect } from 'react';
import { useCart } from './CartContext';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Table from 'react-bootstrap/Table';

function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  // 🛑 Παρακολούθηση του καλαθιού για debugging
  useEffect(() => {
    console.log("📦 Καλάθι ενημερώθηκε:", cart);
  }, [cart]);

  // 🔥 Υπολογισμός συνολικού κόστους
  const totalCost = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Έλεγχος και περιορισμός της ποσότητας (μην επιτρέπει αρνητικές ποσότητες)
  const handleQuantityChange = (id, value) => {
    if (value < 1) {
      alert('Η ποσότητα πρέπει να είναι τουλάχιστον 1');
      return;
    }
    updateQuantity(id, value);
  };

  return (
    <Container className="mt-4">
      <h2>Καλάθι Αγορών</h2>
      {cart.length === 0 ? (
        <p>Το καλάθι είναι άδειο!</p>
      ) : (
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
            {cart.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.price}€</td>
                <td>
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                    style={{ width: "60px" }}
                  />
                </td>
                <td>{(item.price * item.quantity).toFixed(2)}€</td>
                <td>
                  <Button variant="danger" onClick={() => removeFromCart(item.id)}>
                    Αφαίρεση
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      <h4>Συνολικό Κόστος: {totalCost.toFixed(2)}€</h4>
    </Container>
  );
}

export default Cart;
