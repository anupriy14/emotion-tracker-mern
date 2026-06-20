import express from 'express';
import { GoogleGenAI } from '@google/genai';
import Entry from '../models/Entry.js';
import protect from '../middleware/auth.js';

const router = express.Router();

// Initialize the Google Gen AI  .env GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// All routes are protected, meaning req.user is available
router.use(protect);

// POST /api/entries - Create a new entry and auto-detect mood with Gemini
router.post('/', async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Journal content is required' });
    }

    // Prompt Gemini to analyze the entry strictly based on your schema enum
    const prompt = `
      Analyze the following journal entry. 
      1. Determine the mood. It MUST be one of these exact words: 'happy', 'sad', 'anxious', 'angry', 'calm', 'excited', 'neutral'.
      2. Give a mood score from 1 to 10 (1 being extremely low/negative, 10 being extremely high/positive).
      3. Provide a brief, supportive, and insightful reflection (aiInsight) based on the note.

      Respond in JSON format ONLY with this structure:
      {
        "mood": "exact_mood_from_the_list",
        "moodScore": number_between_1_and_10,
        "aiInsight": "your supportive reflection here"
      }

      Journal Entry: "${content}"
    `;

    // Call the Gemini model using the fast and capable gemini-2.5-flash model
    const aiResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    // Parse the JSON response from Gemini, cleaning up potential markdown blockticks
    const rawText = aiResponse.text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const analysis = JSON.parse(rawText);

    // Ensure the mood aligns with your schema enum, fallback to 'neutral' if invalid
    const validMoods = ['happy', 'sad', 'anxious', 'angry', 'calm', 'excited', 'neutral'];
    const finalMood = validMoods.includes(analysis.mood?.toLowerCase()) 
      ? analysis.mood.toLowerCase() 
      : 'neutral';

    // Create and save the new database entry
    const newEntry = await Entry.create({
      user: req.user._id, // User ID attached from your auth middleware
      content,
      mood: finalMood,
      moodScore: Math.min(Math.max(analysis.moodScore || 5, 1), 10), // constrain between 1-10
      aiInsight: analysis.aiInsight || 'Keep reflecting and taking care of yourself.',
    });

    res.status(201).json(newEntry);
  } catch (err) {
    console.error('AI Processing Error:', err);
    res.status(500).json({ message: 'Failed to process entry with AI', error: err.message });
  }
});

// GET /api/entries - Get logged-in user's history, sorted by newest first
router.get('/', async (req, res) => {
  try {
    const entries = await Entry.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(entries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/entries/stats - Calculate mood statistics
router.get('/stats', async (req, res) => {
  try {
    const entries = await Entry.find({ user: req.user._id });
    const total = entries.length;

    if (total === 0) {
      return res.json({ total: 0, moodCounts: {}, avgScore: 0 });
    }

    const sumScore = entries.reduce((acc, curr) => acc + (curr.moodScore || 0), 0);
    const avgScore = (sumScore / total).toFixed(1);

    const moodCounts = entries.reduce((acc, curr) => {
      const mood = curr.mood || 'neutral';
      acc[mood] = (acc[mood] || 0) + 1;
      return acc;
    }, {});

    res.json({ total, moodCounts, avgScore });
  } catch (err) {
    res.status(500).json({ message: 'Failed to calculate statistics', error: err.message });
  }
});

// DELETE /api/entries/:id - Delete an entry
router.delete('/:id', async (req, res) => {
  try {
    const entry = await Entry.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }
    
    res.json({ message: 'Entry removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;