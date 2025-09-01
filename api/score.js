const express = require('express');
const axios = require('axios');
require('dotenv').config(); // .env'den değişkenleri yükle

const app = express();
app.use(express.json());

const SHOPIFY_API_KEY = process.env.SHOPIFY_API_KEY;
const SHOP_URL = process.env.SHOP_URL;

// Skor kayıt endpoint'i
app.post('/api/score', async (req, res) => {
  const { customerId, score } = req.body;
  try {
    // Müşteri metafield'ına skor kaydet
    const metafieldRes = await axios.post(
      `https://${SHOP_URL}/admin/api/2023-07/metafields.json`,
      {
        metafield: {
          namespace: "jumpgame",
          key: "score",
          value: score,
          type: "number_integer",
          owner_id: customerId,
          owner_resource: "customer"
        }
      },
      {
        headers: {
          "X-Shopify-Access-Token": SHOPIFY_API_KEY,
          "Content-Type": "application/json"
        }
      }
    );
    res.json({ success: true, metafield: metafieldRes.data.metafield });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.listen(3000, () => {
  console.log('Score API listening on port 3000');
});