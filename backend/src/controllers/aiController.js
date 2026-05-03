/**
 * AI Controller — Claude Anthropic API proxy
 * API kaliti faqat shu server tomonida ishlatiladi
 */
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function generateAIFeedback(req, res) {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: "Prompt kiritilmagan yoki noto'g'ri formatda" });
  }

  if (prompt.length > 3000) {
    return res.status(400).json({ error: 'Prompt juda uzun (maks. 3000 belgi)' });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'API kalit sozlanmagan. .env faylini tekshiring.' });
  }

  try {
    const message = await client.messages.create({
      model:      'claude-opus-4-5',
      max_tokens: 1024,
      messages:   [{ role: 'user', content: prompt }],
    });

    const feedback = message.content?.[0]?.text || '';
    return res.json({ feedback });

  } catch (err) {
    console.error('Anthropic API error:', err);

    if (err.status === 401) return res.status(401).json({ error: 'API kalit noto\'g\'ri' });
    if (err.status === 429) return res.status(429).json({ error: 'Rate limit: biroz kuting' });
    if (err.status === 529) return res.status(503).json({ error: 'API vaqtincha band' });

    return res.status(500).json({ message: err.message || 'Anthropic API xatosi' });
  }
}
