const express = require("express");
const app = express();
app.use(express.json());

let cart = []; 


app.post("/cart", (req, res) => {
  const { id, product, price } = req.body;

  if (!id || !product || !price) {
    return res.status(400).json({ error: "id, product, and price are required" });
  }

  cart.push({ id, product, price });
  res.json({ message: "Item added to cart", cart });
});


app.get("/cart", (req, res) => {
  res.json(cart);
});


app.get("/cart/total", (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  res.json({ total });
});

app.put("/cart/:id", (req, res) => {
  const { id } = req.params;
  const { product, price } = req.body;

  const item = cart.find((c) => c.id == id);
  if (!item) return res.status(404).json({ error: "Item not found" });

  if (product) item.product = product;
  if (price) item.price = price;

  res.json({ message: "Item updated", item });
});

app.delete("/cart/:id", (req, res) => {
  const { id } = req.params;
  const index = cart.findIndex((c) => c.id == id);

  if (index === -1) return res.status(404).json({ error: "Item not found" });

  const removed = cart.splice(index, 1);
  res.json({ message: "Item deleted", removed });
});


app.delete("/cart", (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared" });
});

app.get("/cart/info", (req, res) => {
  const items = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  res.json({ items, totalPrice });
});


app.listen(3000, () => {
  console.log("Shopping Cart API running on http://localhost:3000");
});
