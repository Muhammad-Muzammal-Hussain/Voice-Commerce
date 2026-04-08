import mongoose from "mongoose";
import Product from "../models/Product.js";

const sampleProducts = [
  {
    title: "AirMax Running Shoes",
    brand: "Nike",
    category: "Footwear",
    description:
      "Lightweight running shoes with cushioned support for daily training.",
    price: 119.99,
    currency: "USD",
    color: "Black",
    sizes: [6, 7, 8, 9, 10, 11, 12],
    image: "nike-air-red.png",
    tags: ["running", "sports", "men"],
    rating: 4.5,
    stock: 25,
    source: "seed",
  },
  {
    title: "Court Vision Sneakers",
    brand: "Nike",
    category: "Footwear",
    description: "Classic street sneaker with modern comfort and a sleek look.",
    price: 89.99,
    currency: "USD",
    color: "White",
    sizes: [6, 7, 8, 9, 10, 11],
    image: "nike-adapt-bb.png",
    tags: ["casual", "street", "unisex"],
    rating: 4.2,
    stock: 18,
    source: "seed",
  },
  {
    title: "Performance Training Jacket",
    brand: "Adidas",
    category: "Apparel",
    description:
      "Breathable jacket for gym sessions and cool-weather training.",
    price: 74.99,
    currency: "USD",
    color: "Blue",
    sizes: [38, 40, 42, 44],
    image: "product5.png",
    tags: ["training", "outerwear", "fitness"],
    rating: 4.7,
    stock: 12,
    source: "seed",
  },
  {
    title: "Smart Sports Watch",
    brand: "FitPro",
    category: "Accessories",
    description:
      "Health tracking smartwatch with heart rate and activity monitoring.",
    price: 139.99,
    currency: "USD",
    color: "Black",
    sizes: [],
    image: "product12.png",
    tags: ["wearable", "fitness", "technology"],
    rating: 4.3,
    stock: 30,
    source: "seed",
  },
];

const seedProducts = async () => {
  try {
    const existingCount = await Product.countDocuments();
    if (existingCount === 0) {
      await Product.insertMany(sampleProducts);
      console.log(`Seeded ${sampleProducts.length} sample products.`);
    }
  } catch (error) {
    console.error("Product seed failed:", error.message);
  }
};

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    await seedProducts();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDB;
