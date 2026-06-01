const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PRODUCTS_FILE = path.join(__dirname, 'db', 'products.json');
const ORDERS_FILE = path.join(__dirname, 'db', 'orders.json');

// Helper functions to read/write JSON files safely
function readJSON(filePath, defaultVal = []) {
  try {
    if (!fs.existsSync(filePath)) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, JSON.stringify(defaultVal, null, 2));
      return defaultVal;
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error);
    return defaultVal;
  }
}

function writeJSON(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error(`Error writing file ${filePath}:`, error);
    return false;
  }
}

// Ensure database files are loaded/initialized
readJSON(PRODUCTS_FILE, []);
readJSON(ORDERS_FILE, []);

// API ENDPOINTS

// 1. Products API
app.get('/api/products', (req, res) => {
  let products = readJSON(PRODUCTS_FILE);
  const { category, search } = req.query;

  if (category && category !== 'All') {
    products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    products = products.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) ||
      p.formula.toLowerCase().includes(q)
    );
  }

  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const products = readJSON(PRODUCTS_FILE);
  const product = products.find(p => p.id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.post('/api/products', (req, res) => {
  const products = readJSON(PRODUCTS_FILE);
  const newProduct = {
    id: 'prod_' + Date.now(),
    name: req.body.name,
    category: req.body.category,
    price: parseFloat(req.body.price),
    image: req.body.image || '/assets/images/default.png',
    description: req.body.description,
    formula: req.body.formula || 'Scientific blend',
    ingredients: req.body.ingredients || 'Aqua, Glycerin...',
    benefits: req.body.benefits || [],
    usage: req.body.usage || 'Apply as needed.',
    rating: parseFloat(req.body.rating) || 5.0,
    reviewsCount: parseInt(req.body.reviewsCount) || 0,
    reviews: req.body.reviews || []
  };

  products.push(newProduct);
  writeJSON(PRODUCTS_FILE, products);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const products = readJSON(PRODUCTS_FILE);
  const index = products.findIndex(p => p.id === req.params.id);

  if (index !== -1) {
    products[index] = { ...products[index], ...req.body };
    writeJSON(PRODUCTS_FILE, products);
    res.json(products[index]);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.delete('/api/products/:id', (req, res) => {
  const products = readJSON(PRODUCTS_FILE);
  const filtered = products.filter(p => p.id !== req.params.id);

  if (products.length !== filtered.length) {
    writeJSON(PRODUCTS_FILE, filtered);
    res.json({ message: 'Product deleted successfully' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// 2. Orders API
app.get('/api/orders', (req, res) => {
  const orders = readJSON(ORDERS_FILE);
  res.json(orders);
});

app.post('/api/orders', (req, res) => {
  const orders = readJSON(ORDERS_FILE);
  const { customer, items, total, paymentMethod, coupon } = req.body;

  const newOrder = {
    id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString(),
    customer: {
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address
    },
    items: items, // Array of { id, name, price, quantity }
    total: parseFloat(total),
    paymentMethod: paymentMethod,
    paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Paid',
    status: 'Pending',
    coupon: coupon || null
  };

  orders.push(newOrder);
  writeJSON(ORDERS_FILE, orders);
  res.status(201).json(newOrder);
});

app.put('/api/orders/:id', (req, res) => {
  const orders = readJSON(ORDERS_FILE);
  const index = orders.findIndex(o => o.id === req.params.id);

  if (index !== -1) {
    orders[index].status = req.body.status || orders[index].status;
    orders[index].paymentStatus = req.body.paymentStatus || orders[index].paymentStatus;
    writeJSON(ORDERS_FILE, orders);
    res.json(orders[index]);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

// 3. Simulated AI Skin Analysis API
app.post('/api/analyze-skin', (req, res) => {
  const { skinType } = req.body; // 'oily', 'dry', 'combination', 'sensitive'
  
  // Custom diagnostic results depending on selected profile
  let scores = {};
  let recommendations = [];

  const products = readJSON(PRODUCTS_FILE);

  if (skinType === 'oily') {
    scores = { Hydration: 72, OilControl: 38, SkinClarity: 55, Firmness: 88 };
    // Recommend Salicylic Foam Cleanser (prod_04) and Niacinamide Serum (prod_01)
    recommendations = products.filter(p => p.id === 'prod_01' || p.id === 'prod_04' || p.id === 'prod_07');
  } else if (skinType === 'dry') {
    scores = { Hydration: 32, OilControl: 90, SkinClarity: 78, Firmness: 65 };
    // Recommend Ceramide Water Gel (prod_02) and Kumkumadi Elixir (prod_08)
    recommendations = products.filter(p => p.id === 'prod_02' || p.id === 'prod_08' || p.id === 'prod_05');
  } else if (skinType === 'sensitive') {
    scores = { Hydration: 58, OilControl: 65, SkinClarity: 62, Firmness: 72 };
    // Recommend Ceramide Gel (prod_02) and Invisible Sunscreen (prod_03)
    recommendations = products.filter(p => p.id === 'prod_02' || p.id === 'prod_03');
  } else { // combination / normal
    scores = { Hydration: 65, OilControl: 60, SkinClarity: 82, Firmness: 80 };
    // Recommend Niacinamide Serum (prod_01) and Sunscreen (prod_03) and Night Cream (prod_05)
    recommendations = products.filter(p => p.id === 'prod_01' || p.id === 'prod_03' || p.id === 'prod_05');
  }

  res.json({
    diagnostics: scores,
    summary: `Based on your selection, your skin shows a profile that would benefit from targeted scientific skincare. We recommend reinforcing your moisture barrier and using high-purity active ingredients.`,
    recommendations: recommendations
  });
});

app.listen(PORT, () => {
  console.log(`Scientific Beauty Products server running at http://localhost:${PORT}`);
});
