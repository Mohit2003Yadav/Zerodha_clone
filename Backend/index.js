require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { HoldingsModel } = require("./model/HoldingModel");
const { PositionsModel } = require("./model/PositionModel");
const { OrderModel } = require("./model/OrderModel");




const app = express();

const PORT = process.env.PORT || 3002;
const MONGO_URL = process.env.MONGO_URL;

if (!MONGO_URL) {
  console.error("Error: MONGO_URL is not defined. Please check your .env file.");
  process.exit(1);
}

if (!MONGO_URL.startsWith("mongodb://") && !MONGO_URL.startsWith("mongodb+srv://")) {
  console.error("Error: Invalid MONGO_URL scheme. It must start with 'mongodb://' or 'mongodb+srv://'.");
  console.error("Current value:", MONGO_URL);
  process.exit(1);
}

// ================== MIDDLEWARES ==================
app.use(cors());



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ================== AUTH ROUTES ==================


// ================== YOUR EXISTING APIs ==================
app.get("/allHoldings", async (req, res) => {
  const holdings = await HoldingsModel.find({});
  res.json(holdings);
});

app.get("/allPositions", async (req, res) => {
  const positions = await PositionsModel.find({});
  res.json(positions);
});

app.post("/newOrder", async (req, res) => {
  console.log("Received Order:", req.body);

  const newOrder = new OrderModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });

  await newOrder.save();

  let holding = await HoldingsModel.findOne({ name: req.body.name });

  if (holding) {
    holding.qty += req.body.qty;
    holding.avg = req.body.price;
    await holding.save();
  } else {
    const newHolding = new HoldingsModel({
      name: req.body.name,
      qty: req.body.qty,
      avg: req.body.price,
      price: req.body.price,
      net: "0.00%",
      day: "0.00%",
    });
    await newHolding.save();
  }

  res.send("Order saved!");
});

// ================== DATABASE CONNECTION ==================
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB connected successfully");
    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  })
  .catch((err) => console.error(err));
