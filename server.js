require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const cheerio = require('cheerio');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ==========================================
// 1. SERVE THE FRONTEND
// ==========================================
app.get('/', (req, res) => {
    // This serves your index.html when you go to http://localhost:4000
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ==========================================
// 2. WEB SCRAPING FUNCTION
// ==========================================
async function scrapeWebsite(url) {
    try {
        const { data } = await axios.get(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
        });

        const $ = cheerio.load(data);

        // Remove unnecessary elements
        $('script').remove();
        $('style').remove();
        $('nav').remove();
        $('footer').remove();
        $('header').remove();

        // Extract text and clean up spaces
        let text = $('body').text();
        text = text.replace(/\s+/g, ' ').trim();

        // Truncate text to prevent exceeding the AI's token limit
        if (text.length > 6000) {
            text = text.substring(0, 6000) + "... [text truncated due to length]";
        }

        return text;
    } catch (error) {
        console.error("Scraping error:", error.message);
        return "Error: Could not scrape the website. Please check the URL.";
    }
}

// ==========================================
// 3. CHAT API ENDPOINT
// ==========================================
app.post('/api/chat', async (req, res) => {
    const { url, userMessage } = req.body;

    if (!url || !userMessage) {
        return res.status(400).json({ error: "URL and message are required" });
    }

    try {
        // Step A: Scrape the website
        console.log(`Scraping: ${url}`);
        const scrapedContext = await scrapeWebsite(url);

        if (scrapedContext.startsWith("Error:")) {
            return res.status(400).json({ error: scrapedContext });
        }

        // Step B: Call Alibaba Cloud Model Studio
        console.log("Sending to Alibaba Cloud AI...");
        const response = await axios.post(
            'https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions',
            {
                model: 'qwen-max',
                messages: [
                    {
                        role: 'system',
                        content: `You are a helpful assistant. Answer the user's question based ONLY on the following website context. If the answer is not in the context, say "I don't know based on the provided website." \n\nWebsite Context:\n${scrapedContext}`
                    },
                    {
                        role: 'user',
                        content: userMessage
                    }
                ],
                temperature: 0.7
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.ALIBABA_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        // Step C: Send the AI reply back
        const aiReply = response.data.choices[0].message.content;
        res.json({ reply: aiReply });

    } catch (error) {
        if (error.response) {
            console.error("Alibaba API Error:", error.response.data);
        } else {
            console.error("Server Error:", error.message);
        }
        res.status(500).json({ error: "Failed to get response from AI. Check terminal for details." });
    }
});

// ==========================================
// 4. START THE SERVER ON PORT 4000
// ==========================================
const PORT = 4000; // Hardcoded to 4000 as requested
app.listen(PORT, () => {
    console.log(`✅ Server is running! Open your browser to: http://localhost:${PORT}`);
});