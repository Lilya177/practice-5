const express = require("express");
const { nanoid } = require("nanoid");
const cors = require("cors");

const app = express();
const port = 3000;

app.use(express.json());

app.use(cors({
  origin: "http://localhost:3001",
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use((req, res, next) => {
  res.on("finish", () => {
    console.log(`[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`);
    if (["POST", "PATCH", "PUT"].includes(req.method)) {
      console.log("Body:", req.body);
    }
  });
  next();
});

let products = [
  { id: nanoid(6), name: "Солнцезащитные очки RayBan", category: "Очки", description: "Защита от солнца", price: 19000, stock: 20 },
  { id: nanoid(6), name: "Оправа Gucci", category: "Оправы", description: "Металлическая стильная оправа", price: 24500, stock: 12 },
  { id: nanoid(6), name: "Контактные линзы Acuvue", category: "Линзы", description: "Мягкие линзы на 2 недели", price: 3200, stock: 35 },
  { id: nanoid(6), name: "Раствор ReNu", category: "Аксессуары", description: "Раствор для линз", price: 950, stock: 50 },
  { id: nanoid(6), name: "Очки BlueBlock", category: "Очки", description: "Защита от синего света", price: 7800, stock: 18 },
  { id: nanoid(6), name: "Детская оправа Fisher", category: "Оправы", description: "Прочная детская оправа", price: 5400, stock: 14 },
  { id: nanoid(6), name: "Футляр для очков", category: "Аксессуары", description: "Жёсткий футляр", price: 1200, stock: 40 },
  { id: nanoid(6), name: "Салфетка микрофибра", category: "Аксессуары", description: "Для очистки линз", price: 300, stock: 100 },
  { id: nanoid(6), name: "Очки Polaroid", category: "Очки", description: "Поляризационные линзы", price: 11000, stock: 16 },
  { id: nanoid(6), name: "Оправа черная", category: "Оправы", description: "Прочная базовая оправа", price: 2600, stock: 15 },
  { id: nanoid(6), name: "Линзы Air Optix", category: "Линзы", description: "Месячные линзы", price: 2800, stock: 25 }
];

function findProductOr404(id, res) {
  const product = products.find(p => p.id === id);
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return null;
  }
  return product;
}


// GET все
app.get("/api/products", (req, res) => {
  res.json(products);
});

// GET по id
app.get("/api/products/:id", (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;
  res.json(product);
});

// POST
app.post("/api/products", (req, res) => {
  const { name, category, description, price, stock } = req.body;

  if (!name || !category || !description) {
    return res.status(400).json({ error: "Заполните все поля" });
  }

  const newProduct = {
    id: nanoid(6),
    name: name.trim(),
    category: category.trim(),
    description: description.trim(),
    price: Number(price),
    stock: Number(stock),
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PATCH
app.patch("/api/products/:id", (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;

  Object.assign(product, req.body);
  res.json(product);
});

// DELETE
app.delete("/api/products/:id", (req, res) => {
  products = products.filter(p => p.id !== req.params.id);
  res.status(204).send();
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(port, () => {
  console.log(`Сервер запущен: http://localhost:${port}`);
});