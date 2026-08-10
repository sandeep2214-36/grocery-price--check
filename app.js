// server.js
import express from "express";
import fetch from "node-fetch"; // npm install node-fetch

const app = express();
const PORT = 3000;

// Example search endpoint
app.get("/api/search", async (req, res) => {
  const query = req.query.query;

  try {
    // 👉 ఇక్కడ నువ్వు authorized grocery APIs connect చేయాలి.
    // ఉదా: Amazon Product Advertising API, BigBasket Partner API, Walmart API
    // API keys backend లో ఉంచాలి, frontend లో కాదు.

    // Example pseudo-call (replace with real API):
    // const apiRes = await fetch(`https://api.bigbasket.com/search?q=${query}`, {
    //   headers: { Authorization: `Bearer ${process.env.BIGBASKET_KEY}` }
    // });
    // const apiData = await apiRes.json();

    // Normalize data (demo structure shown)
    const products = [
      {
        name: "India Gate Basmati Rice",
        brand: "India Gate",
        size: "5 kg",
        price: 699,
        oldPrice: 799,
        discount: "12% OFF",
        store: "BigBasket",
        url: "https://www.bigbasket.com/product/rice",
        img: "https://via.placeholder.com/250x200?text=Rice",
        updated: new Date().toISOString()
      },
      {
        name: "Amul Milk",
        brand: "Amul",
        size: "1 L",
        price: 55,
        oldPrice: 60,
        discount: "8% OFF",
        store: "Amazon",
        url: "https://www.amazon.in/product/milk",
        img: "https://via.placeholder.com/250x200?text=Milk",
        updated: new Date().toISOString()
      }
    ];

    res.json({ products });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch product data" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend API running at http://localhost:${PORT}`);
});
