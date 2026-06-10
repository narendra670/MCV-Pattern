const express = require('express');
// const connectDB = require('./config/db');
const dotenv = require('dotenv');
const productRoutes = require("./routes/productRoutes");

const app = express()
app.use(express.json());  // to parse the json data from body

dotenv.config();
const PORT = process.env.PORT || 6000;
// connectDB();


app.use("/api", productRoutes);       //Load the product routes

app.get("/", (req, res) => {
    res.send("API is running...");
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

