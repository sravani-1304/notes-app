require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

connectDB();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/notes", require("./routes/noteRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));
app.use("/api/notes", require("./routes/noteRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));
