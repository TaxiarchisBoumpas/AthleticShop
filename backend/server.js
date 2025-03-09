const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "signup",
});

// Middleware για JWT
const verifyJWT = (req, res, next) => {
  const token = req.headers["access-token"];
  if (!token) return res.status(401).json({ auth: false, message: "No token provided" });

  jwt.verify(token, process.env.JWT_SECRET || 'your_strong_secret_here', (err, decoded) => {
    if (err) return res.status(401).json({ auth: false, message: "Invalid token" });

    console.log("🔑 Decoded JWT:", decoded);  // Ελέγξτε αν το token αποκωδικοποιείται σωστά
    req.userId = decoded.id;  // Θέτουμε το userId από το token
    next();
  });
};

// Εγγραφή χρήστη
app.post("/signup", async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const sql = "INSERT INTO login (`name`, `email`, `password`) VALUES (?)";
    const values = [req.body.name, req.body.email, hashedPassword];

    db.query(sql, [values], (err, result) => {
      if (err) return res.status(500).json({ error: "Database error" });

      const token = jwt.sign({ id: result.insertId }, process.env.JWT_SECRET || 'your_strong_secret_here', {
        expiresIn: '1h'
      });

      res.status(201).json({ auth: true, token });
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Σύνδεση χρήστη
app.post("/login", (req, res) => {
  const sql = "SELECT * FROM login WHERE email = ?";
  
  db.query(sql, [req.body.email], async (err, data) => {
    if (err) return res.status(500).json({ auth: false, error: "Database error" });
    if (data.length === 0) return res.status(401).json({ auth: false, error: "User not found" });

    const user = data[0];
    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) return res.status(401).json({ auth: false, error: "Invalid password" });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'your_strong_secret_here', {
      expiresIn: '1h'
    });

    res.json({ auth: true, token, user: { id: user.id, name: user.name, email: user.email } });
  });
});

// Προσθήκη προϊόντος
app.post("/products", (req, res) => {
  const { name, description, price, image, category } = req.body;
  const sql = "INSERT INTO products (name, description, price, image, category) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [name, description, price, image, category], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ success: true, productId: result.insertId });
  });
});

// Ανάκτηση προϊόντων
// Ανάκτηση προϊόντων με φίλτρο κατηγορίας
app.get("/products", (req, res) => {
  const { category } = req.query; // Λαμβάνουμε την κατηγορία από τα query params

  let sql = "SELECT * FROM products";
  const params = [];

  if (category) {
    sql += " WHERE category = ?";
    params.push(category);
  }

  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});


// Ανάκτηση προϊόντων στο καλάθι
app.get("/cart", verifyJWT, (req, res) => {
  const userId = req.userId;

  if (!userId) {
    return res.status(401).json({ error: "User ID not found in token" });
  }

  const sql = `SELECT products.*, cart.quantity 
               FROM cart 
               JOIN products ON cart.product_id = products.id
               WHERE cart.user_id = ?`;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "Cart is empty" });
    }

    res.json(results);  // Επιστροφή των προϊόντων στο καλάθι
  });
});

// Προσθήκη προϊόντος στο καλάθι
app.post("/cart", verifyJWT, (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.userId;

  if (!productId || !quantity) {
    return res.status(400).json({ error: "Product ID and quantity are required" });
  }

  const sql = "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE quantity = quantity + ?";
  
  db.query(sql, [userId, productId, quantity, quantity], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ success: true });
  });
});

// Διαγραφή από το καλάθι
app.delete("/cart/:productId", verifyJWT, (req, res) => {
  const sql = "DELETE FROM cart WHERE user_id = ? AND product_id = ?";
  db.query(sql, [req.userId, req.params.productId], (err) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ success: true });
  });
});

// Ενημέρωση ποσότητας στο καλάθι
app.put("/cart/:productId", verifyJWT, (req, res) => {
  const { quantity } = req.body;
  if (quantity < 1) return res.status(400).json({ error: "Quantity must be at least 1" });

  const sql = "UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?";
  
  db.query(sql, [quantity, req.userId, req.params.productId], (err) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ success: true });
  });
});

// Δημιουργία παραγγελίας
app.post("/orders", verifyJWT, (req, res) => {
  const { total_price } = req.body;
  const orderSql = "INSERT INTO orders (user_id, total_price) VALUES (?, ?)";

  db.query(orderSql, [req.userId, total_price], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    const orderId = result.insertId;
    
    // Προσθήκη προϊόντων στην παραγγελία
    const insertOrderItemsSql = "INSERT INTO order_items (order_id, product_id, quantity) SELECT ?, product_id, quantity FROM cart WHERE user_id = ?";
    db.query(insertOrderItemsSql, [orderId, req.userId], (err) => {
      if (err) return res.status(500).json({ error: "Failed to add items to order" });

      // Καθαρισμός του καλαθιού μετά την παραγγελία
      const clearCartSql = "DELETE FROM cart WHERE user_id = ?";
      db.query(clearCartSql, [req.userId], (err) => {
        if (err) return res.status(500).json({ error: "Failed to clear cart" });
        res.json({ success: true, orderId });
      });
    });
  });
});

// Ανάκτηση παραγγελιών
app.get("/orders", verifyJWT, (req, res) => {
  const sql = `
    SELECT o.id, o.total_price, o.created_at, p.name, p.price, oi.quantity
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    JOIN products p ON oi.product_id = p.id
    WHERE o.user_id = ?
    ORDER BY o.created_at DESC`;

  db.query(sql, [req.userId], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});

// Επαλήθευση αυθεντικοποίησης
app.get("/checkauth", verifyJWT, (req, res) => {
  res.json({ auth: true });
});

app.listen(8081, () => {
  console.log("Server running on port 8081");
});
