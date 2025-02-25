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
    res.status(500).json({ error: "Password hashing failed" });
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



// Ανάκτηση προϊόντων
app.get("/api/products", (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});

// Προσθήκη στο καλάθι
app.post("/api/cart", verifyJWT, (req, res) => {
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
app.get("/api/cart", verifyJWT, (req, res) => {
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
app.delete("/api/cart/:productId", verifyJWT, (req, res) => {
  const sql = "DELETE FROM cart WHERE user_id = ? AND product_id = ?";
  db.query(sql, [req.userId, req.params.productId], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ success: true });
  });
});

app.listen(8081, () => {
  console.log("Server running on port 8081");
});