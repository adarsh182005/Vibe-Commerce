require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// ------------- Optional MongoDB setup -------------
let useMongo = false;
let CartModel = null;
let ProductModel = null;

if (process.env.MONGO_URI) {
  useMongo = true;
  const mongoose = require('mongoose');
  mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(()=> console.log('Connected to MongoDB'))
    .catch(err => { console.error('MongoDB connection error', err); useMongo = false; });

  const productSchema = new mongoose.Schema({
    productId: String,
    name: String,
    price: Number
  });
  const cartItemSchema = new mongoose.Schema({
    id: String,
    productId: String,
    name: String,
    price: Number,
    qty: Number
  });

  ProductModel = mongoose.model('Product', productSchema);
  CartModel = mongoose.model('CartItem', cartItemSchema);
}
// --------------------------------------------------

// ------------- Mock product list -------------
const mockProducts = [
  { id: 'p1', name: 'Vibe T-Shirt', price: 399 },
  { id: 'p2', name: 'Vibe Hoodie', price: 999 },
  { id: 'p3', name: 'Vibe Cap', price: 199 },
  { id: 'p4', name: 'Vibe Mug', price: 149 },
  { id: 'p5', name: 'Vibe Sticker Pack', price: 99 },
  { id: 'p6', name: 'Vibe Tote Bag', price: 249 }
];
// if using Mongo and empty, you may pre-seed later

// ------------- In-memory cart store (fallback) -------------
let cart = []; // each item: { id, productId, name, price, qty }

// Utilities
function calcTotal(items) {
  return items.reduce((s, it) => s + (it.price * it.qty), 0);
}

// ----------------- Routes -----------------

// GET /api/products
app.get('/api/products', async (req, res) => {
  try {
    if (useMongo && ProductModel) {
      const products = await ProductModel.find({});
      if (products.length) {
        return res.json(products.map(p => ({ id: p.productId, name: p.name, price: p.price })));
      }
    }
    res.json(mockProducts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /api/cart
app.get('/api/cart', async (req, res) => {
  try {
    if (useMongo && CartModel) {
      const items = await CartModel.find({});
      return res.json({ items, total: calcTotal(items) });
    }
    res.json({ items: cart, total: calcTotal(cart) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// POST /api/cart -> { productId, qty }
app.post('/api/cart', async (req, res) => {
  try {
    const { productId, qty } = req.body;
    const product = (mockProducts.find(p => p.id === productId)) || null;
    if (!product) return res.status(400).json({ error: 'Product not found' });

    if (useMongo && CartModel) {
      let existing = await CartModel.findOne({ productId });
      if (existing) {
        existing.qty = existing.qty + (qty || 1);
        await existing.save();
      } else {
        const newItem = new CartModel({
          id: uuidv4(),
          productId,
          name: product.name,
          price: product.price,
          qty: qty || 1
        });
        await newItem.save();
      }
      const items = await CartModel.find({});
      return res.json({ items, total: calcTotal(items) });
    }

    // in-memory
    const existing = cart.find(it => it.productId === productId);
    if (existing) {
      existing.qty += (qty || 1);
    } else {
      cart.push({
        id: uuidv4(),
        productId: product.id,
        name: product.name,
        price: product.price,
        qty: qty || 1
      });
    }
    res.json({ items: cart, total: calcTotal(cart) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

// DELETE /api/cart/:id
app.delete('/api/cart/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (useMongo && CartModel) {
      await CartModel.deleteOne({ id });
      const items = await CartModel.find({});
      return res.json({ items, total: calcTotal(items) });
    }
    cart = cart.filter(it => it.id !== id);
    res.json({ items: cart, total: calcTotal(cart) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to remove item' });
  }
});

// POST /api/checkout -> { cartItems: [...] , name, email }
app.post('/api/checkout', async (req, res) => {
  try {
    const { cartItems = [], name, email } = req.body;
    const total = calcTotal(cartItems);
    const receipt = {
      id: uuidv4(),
      name: name || 'Guest',
      email: email || '',
      items: cartItems,
      total,
      timestamp: new Date().toISOString()
    };

    // clear cart
    if (useMongo && CartModel) {
      await CartModel.deleteMany({});
    } else {
      cart = [];
    }

    res.json({ receipt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Checkout failed' });
  }
});

// seed products to DB (optional endpoint)
app.post('/api/seed-products', async (req, res) => {
  if (!useMongo || !ProductModel) return res.status(400).json({ error: 'Mongo not enabled' });
  const docs = mockProducts.map(p => ({ productId: p.id, name: p.name, price: p.price }));
  await ProductModel.deleteMany({});
  await ProductModel.insertMany(docs);
  res.json({ ok: true, count: docs.length });
});

// start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
