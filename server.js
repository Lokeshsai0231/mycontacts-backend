const express = require("express");
const connectDb = require("./config/dbConnection");
const errorHandler = require("./middleware/errorHandler");
const cors = require("cors");
const dotenv = require("dotenv").config();

connectDb();

const app = express();

// ✅ CHANGE PORT
const port = process.env.PORT || 5000;

// ✅ ADD CORS
app.use(cors({
  origin: "http://localhost:3000",
}));

app.use(express.json());

app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
