require("dotenv").config();
const express = require("express");
const cors = require("cors");
const {sequelize} = require("./models");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

const path = require('path');
const authRoutes = require('./routes/authRoutes');
const memberRoutes = require('./routes/memberRoutes');
const adminRoutes = require('./routes/adminRoutes');

app.get("/", (req, res) => {
 res.json({
  message: "Welcome to API Monitoring Kaderisasi KMPA Argawajra Nawasena",
 });
});

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api/auth', authRoutes);
app.use('/api/member', memberRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;

// Test database connection and start server
sequelize
 .authenticate()
 .then(() => {
  console.log("Database connected successfully.");
  app.listen(PORT, () => {
   console.log("Server running on port", PORT);
  });
 })
 .catch((err) => {
  console.error("Failed to connect to the database: ", err);
 });
