const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors({
  origin: "http://localhost:3000", // Επιτρέψτε αιτήματα μόνο από το frontend
  methods: ["GET", "POST"], // Επιτρέψτε μόνο GET και POST αιτήματα
  credentials: true // Επιτρέψτε την αποστολή cookies και headers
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
    req.userId = decoded.id;
    next();
  });
};

// Εγγραφή χρήστη
app.post("/signup", async (req, res) => {
  try {
    console.log("Received signup request:", req.body);  // 🛠 Log για τα δεδομένα που έρχονται

    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const sql = "INSERT INTO login (`name`, `email`, `password`) VALUES (?)";
    const values = [req.body.name, req.body.email, hashedPassword];
    
    db.query(sql, [values], (err, result) => {
      if (err) {
        console.error("Database error:", err);  // 🛠 Log για error από τη βάση
        return res.status(500).json({ error: "Database error" });
      }
      
      const token = jwt.sign({ id: result.insertId }, process.env.JWT_SECRET || 'your_strong_secret_here', {
        expiresIn: '1h'
      });
      
      res.status(201).json({ auth: true, token });
    });
  } catch (error) {
    console.error("Signup error:", error);  // 🛠 Log για οποιοδήποτε άλλο error
    res.status(500).json({ error: "Server error" });
  }
});


// Σύνδεση χρήστη
app.post("/login", (req, res) => {
  console.log("Login request received:", req.body); // Debugging log
  const sql = "SELECT * FROM login WHERE email = ?";
  
  db.query(sql, [req.body.email], async (err, data) => {
    if (err) {
      console.error("Database error:", err); // Debugging log
      return res.status(500).json({ auth: false, error: "Database error" });
    }
    
    if (data.length === 0) {
      console.log("User not found:", req.body.email); // Debugging log
      return res.status(401).json({ auth: false, error: "User not found" });
    }

    const user = data[0];
    const validPassword = await bcrypt.compare(req.body.password, user.password);
    
    if (!validPassword) {
      console.log("Invalid password for user:", req.body.email); // Debugging log
      return res.status(401).json({ auth: false, error: "Invalid password" });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'your_strong_secret_here', {
      expiresIn: '1h'
    });

    console.log("Login successful, token generated:", token); // Debugging log
    res.json({ auth: true, token, user: { id: user.id, name: user.name, email: user.email } });
  });
});

// Προσθήκη προϊόντος
app.post("/products", (req, res) => {
  const { name, description, price, image, category } = req.body;

  const sql = "INSERT INTO products (name, description, price, image, category) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, description, price, image, category], (err, result) => {
      if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error" });
      }
      res.json({ success: true, productId: result.insertId });
  });
});




// Ανάκτηση προϊόντων
app.get("/products", (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    console.log("Results:", results);  // ➡️ Βάλε αυτό για να δεις αν έρχονται δεδομένα
    res.json(results);
  });
});



// Προσθήκη στο καλάθι
app.post("/cart", verifyJWT, (req, res) => {
  const { product_id, quantity } = req.body;
  
  const sql = `INSERT INTO cart (user_id, product_id, quantity) 
               VALUES (?, ?, ?)
               ON DUPLICATE KEY UPDATE quantity = quantity + ?`;
               
  db.query(sql, [req.userId, product_id, quantity, quantity], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ success: true });
  });
});

// Ανάκτηση καλαθιού
app.get("/cart", verifyJWT, (req, res) => {
  const sql = `SELECT products.*, cart.quantity 
               FROM cart 
               JOIN products ON cart.product_id = products.id
               WHERE user_id = ?`;
               
  db.query(sql, [req.userId], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});

// Διαγραφή από το καλάθι
app.delete("/cart/:productId", verifyJWT, (req, res) => {
  const sql = "DELETE FROM cart WHERE user_id = ? AND product_id = ?";
  db.query(sql, [req.userId, req.params.productId], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ success: true });
  });
});

// Δημιουργία παραγγελίας
app.post("/orders", verifyJWT, (req, res) => {
  const { total_price } = req.body;

  console.log("Received order request:", { user_id: req.userId, total_price });  // 🛠 Log για τα δεδομένα που έρχονται

  // Ξεκινάμε συναλλαγή
  db.beginTransaction(err => {
    if (err) {
      console.error("Transaction error:", err);  // 🛠 Log για σφάλματα συναλλαγής
      return res.status(500).json({ error: "Transaction error" });
    }

    // Βήμα 1: Δημιουργία παραγγελίας
    const orderSql = "INSERT INTO orders (user_id, total_price) VALUES (?, ?)";
    db.query(orderSql, [req.userId, total_price], (err, result) => {
      if (err) {
        console.error("Database error on order creation:", err);  // 🛠 Log για σφάλματα στη βάση
        db.rollback();
        return res.status(500).json({ error: "Database error" });
      }

      const orderId = result.insertId;
      console.log("Order created with ID:", orderId);  // 🛠 Log για επιτυχία

      // Βήμα 2: Μεταφορά προϊόντων από το καλάθι στο order_items
      const itemsSql = `
        INSERT INTO order_items (order_id, product_id, quantity)
        SELECT ?, product_id, quantity FROM cart WHERE user_id = ?`;
        
      db.query(itemsSql, [orderId, req.userId], (err) => {
        if (err) {
          console.error("Database error on moving items to order_items:", err);  // 🛠 Log για σφάλματα στη βάση
          db.rollback();
          return res.status(500).json({ error: "Database error" });
        }

        console.log("Products moved to order_items for order ID:", orderId);  // 🛠 Log για επιτυχία

        // Βήμα 3: Διαγραφή προϊόντων από το καλάθι
        const clearCartSql = "DELETE FROM cart WHERE user_id = ?";
        db.query(clearCartSql, [req.userId], (err) => {
          if (err) {
            console.error("Database error on clearing cart:", err);  // 🛠 Log για σφάλματα στη βάση
            db.rollback();
            return res.status(500).json({ error: "Database error" });
          }

          console.log("Cart cleared for user ID:", req.userId);  // 🛠 Log για επιτυχία

          // Ολοκλήρωση συναλλαγής
          db.commit(err => {
            if (err) {
              console.error("Transaction commit error:", err);  // 🛠 Log για σφάλματα συναλλαγής
              db.rollback();
              return res.status(500).json({ error: "Transaction error" });
            }

            console.log("Order completed successfully! Order ID:", orderId);  // 🛠 Log για επιτυχία
            res.json({ success: true, orderId });
          });
        });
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



app.listen(8081, () => {
  console.log("Server running on port 8081");
});