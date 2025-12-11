const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// --- ВСТАВЬ СЮДА СВОЮ ССЫЛКУ MONGODB ---
// Пример: 'mongodb+srv://admin:password123@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority'
const MONGO_URI = 'mongodb+srv://admin:admin123@coffee.w9pznqy.mongodb.net/?appName=coffee';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ БАЗА ДАННЫХ ПОДКЛЮЧЕНА!'))
    .catch(err => console.error('❌ Ошибка базы:', err));

// Схема заказа
const OrderSchema = new mongoose.Schema({
    userName: String,
    items: Array,
    totalPrice: Number,
    status: { type: String, default: 'new' }, // 'new' или 'ready'
    createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', OrderSchema);

// 1. Получить список заказов
app.get('/orders', async (req, res) => {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
});

// 2. Создать заказ
app.post('/order', async (req, res) => {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json({ success: true });
});

// 3. Обновить статус (для повара)
app.post('/status', async (req, res) => {
    const { id, status } = req.body;
    await Order.findByIdAndUpdate(id, { status });
    res.json({ success: true });
});

app.listen(5000, () => console.log('🚀 СЕРВЕР ЗАПУЩЕН НА ПОРТУ 5000'));