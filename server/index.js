require('dotenv').config();
const express = require('express');
const productRoute = require('./routes/product.route.js');
const cors = require('cors');

const connectDB = require('./config/db.js');

const PORT = 5000 || process.env.PORT;
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false })); // enable other methods than JSON
app.use(cors());
// routes
app.use("/api/products/", productRoute);

app.get('/', (req, res) => {
  res.send("Welcome to the Node API!");
});

// Connect to DB
connectDB();

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
