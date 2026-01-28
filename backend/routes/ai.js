import express from 'express';
import Product from '../models/Product.js';
import OpenAI from 'openai';

const router = express.Router();

// Lazy initialization of OpenAI client to ensure env vars are loaded
let openai = null;

const getOpenAIClient = () => {
  if (!openai) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not configured in environment variables');
    }
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openai;
};

// POST /api/ai/product-helper
router.post('/product-helper', async (req, res) => {
  try {
    const { productId, question } = req.body;

    // Validate input
    if (!productId || !question) {
      return res.status(400).json({ 
        message: 'Product ID and question are required' 
      });
    }

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ 
        message: 'OpenAI API key is not configured' 
      });
    }

    // Fetch product from database
    const product = await Product.findById(productId).populate('category');
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Get category name
    const categoryName = product.category?.name || product.categoryName || 'Unknown';

    // Build the AI prompt
    const prompt = `Siz onlayn san'at va qo'lda yasalgan buyumlar do'konining foydali AI yordamchisisiz.

Mahsulot ma'lumotlari:
Nomi: ${product.titleUz || product.title}
Kategoriya: ${categoryName}
Tavsif (UZ): ${product.descriptionUz || product.description}
Tavsif (RU): ${product.descriptionRu || product.description}
Narxi: ${product.price} so'm

Foydalanuvchi savoli:
${question}

Javob bering aniq, xushmuomala va o'zbek tilida.
Mahsulotga oid bo'ling.
Ma'lumotlarni o'ylab topmang.
Agar savol mahsulotga tegishli bo'lmasa, buni ayting va faqat mahsulot ma'lumotlariga asoslanib javob bering.`;

    // Call OpenAI API
    const openaiClient = getOpenAIClient();
    const completion = await openaiClient.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Siz onlayn do\'konning mahsulot yordamchisisiz. Faqat berilgan mahsulot ma\'lumotlariga asoslanib javob bering.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    // Extract the answer
    const answer = completion.choices[0]?.message?.content || 
      'Kechirasiz, javob olishda xatolik yuz berdi.';

    // Return the answer
    res.json({ answer });

  } catch (error) {
    console.error('AI Product Helper Error:', error);
    
    // Handle OpenAI API errors
    if (error.response) {
      const statusCode = error.response.status || 500;
      const errorMessage = error.response.data?.error?.message || error.response.statusText || 'OpenAI API error';
      return res.status(statusCode).json({ 
        message: `AI xizmati xatosi: ${errorMessage}` 
      });
    }
    
    // Handle network errors
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      return res.status(503).json({ 
        message: 'AI xizmatiga ulanib bo\'lmadi. Iltimos, keyinroq qayta urinib ko\'ring.' 
      });
    }
    
    res.status(500).json({ 
      message: error.message || 'Ichki server xatosi' 
    });
  }
});

export default router;
