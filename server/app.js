const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.error('Could not connect to MongoDB:', err));

// Schema and Model
const MenuItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  inStock: Boolean
});
const MenuItem = mongoose.model('MenuItem', MenuItemSchema);

// Routes
app.get('/menu', async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
});

app.post('/menu', async (req, res) => {
  const newItem = new MenuItem(req.body);
  await newItem.save();
  res.status(201).send('Item added!');
});

app.put('/menu/:id', async (req, res) => {
  const { id } = req.params;
  const update = req.body;
  await MenuItem.findByIdAndUpdate(id, update);
  res.send('Item updated!');
});

app.delete('/menu/:id', async (req, res) => {
  const { id } = req.params;
  await MenuItem.findByIdAndRemove(id);
  res.send('Item deleted!');
});

// Price Reset Endpoint
app.put('/menu/reset-prices', async (req, res) => {
  await MenuItem.updateMany({}, { price: 0 });
  res.send('All prices reset!');
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));