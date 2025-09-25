// src/server/server.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 4000;

/* 基础中间件 */
app.use(cors());
app.use(express.json());

/* 静态资源：/src/server/public 下的文件通过根路径提供，如 /admin.css */
app.use(express.static(path.join(__dirname, 'public')));

/* 友好路由：直接打开后台订单页 */
app.get('/admin/orders', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'orders.html'));
});

/* Health */
app.get('/health', (_req, res) => res.json({ ok: true }));

/* ---- Orders APIs ---- */
app.get('/orders', async (req, res) => {
  try {
    const { userId } = req.query;
    const orders = await prisma.order.findMany({
      where: userId ? { userId: String(userId) } : undefined,
      orderBy: { createdAt: 'desc' },
      include: { items: true },
    });
    res.json(orders);
  } catch (err) {
    console.error('GET /orders error:', err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

app.get('/orders/:id', async (req, res) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: String(req.params.id) },
      include: { items: true },
    });
    if (!order) return res.status(404).json({ error: 'Not found' });
    res.json(order);
  } catch (err) {
    console.error('GET /orders/:id error:', err);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

app.post('/orders', async (req, res) => {
  try {
    const {
      userId = null,
      items,
      subtotal = 0,
      couponCode = null,
      couponType = null,
      couponValue = null,
      discount = 0,
      total = 0,
      note = null,
    } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'items is required and must be a non-empty array' });
    }

    const createItems = items.map(i => {
      const productId = String(i.productId ?? i.id ?? '');
      if (!productId) throw new Error('Each item must have productId or id');
      return {
        productId,
        name: i.name,
        price: Number(i.price) || 0,
        qty: Number(i.qty) || 1,
        image: i.image ?? null,
      };
    });

    const created = await prisma.order.create({
      data: {
        userId,
        subtotal: Number(subtotal) || 0,
        couponCode,
        couponType,
        couponValue: couponValue == null ? null : Number(couponValue),
        discount: Number(discount) || 0,
        total: Number(total) || 0,
        note,
        items: { create: createItems },
      },
      include: { items: true },
    });

    res.status(201).json(created);
  } catch (err) {
    console.error('POST /orders error:', err);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

/* 优雅关闭 */
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

app.listen(PORT, () => {
  console.log(`API on http://localhost:${PORT}`);
});
app.patch('/orders/:id', async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'status is required' });

    const updated = await prisma.order.update({
      where: { id: String(req.params.id) },
      data: { status },
    });

    res.json(updated);
  } catch (err) {
    console.error('PATCH /orders/:id error:', err);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});
app.delete('/orders/:id', async (req, res) => {
  try {
    await prisma.order.delete({
      where: { id: String(req.params.id) },
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('DELETE /orders/:id error:', err);
    res.status(500).json({ error: 'Failed to delete order' });
  }
});