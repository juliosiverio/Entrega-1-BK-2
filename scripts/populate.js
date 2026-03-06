require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../src/models/Product');
const Cart = require('../src/models/Cart');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('✅ MongoDB conectado');
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error);
    process.exit(1);
  }
};

const products = [
  { title: 'Notebook Gamer', description: 'Alto rendimiento', price: 1200, code: 'NB-001', stock: 15, category: 'Electrónica', status: true },
  { title: 'Mouse Inalámbrico', description: 'Ergonómico', price: 25, code: 'MOU-002', stock: 50, category: 'Periféricos', status: true },
  { title: 'Teclado Mecánico', description: 'RGB', price: 80, code: 'TEC-003', stock: 30, category: 'Periféricos', status: true },
  { title: 'Monitor 27" 4K', description: 'HDR', price: 450, code: 'MON-004', stock: 20, category: 'Monitores', status: true },
];

const populateDatabase = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Cart.deleteMany({});
    const createdProducts = await Product.insertMany(products);
    const exampleCart = new Cart({
      products: [
        { product: createdProducts[0]._id, quantity: 1 },
        { product: createdProducts[1]._id, quantity: 2 },
      ],
    });
    await exampleCart.save();
    console.log(`✅ ${createdProducts.length} productos y carrito creados`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

populateDatabase();
