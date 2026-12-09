/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { PERSONAL_INFO, SKILLS, EXPERIENCES, PROJECTS } from './src/data.js';

dotenv.config();

const app = express();
const PORT = 3001;

// Body parsing middleware
app.use(express.json());

// Initialize Nodemailer Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this if using another provider
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// In-memory store for contacts (cleared when server restarts, perfect for prototype display)
const contactMessages: any[] = [];

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// 1. Contact Form Endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const newMessage = {
    id: `msg-${Date.now()}`,
    name,
    email,
    subject: subject || 'No Subject',
    message,
    timestamp: new Date().toISOString()
  };

  contactMessages.push(newMessage);
  console.log(`[Contact Form Received] From ${name} (${email}): ${message}`);

  // Send Email Notification
  try {
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER, // Sends the email to yourself
        replyTo: email, // Allows you to reply directly to the sender
        subject: `New Portfolio Message: ${subject || 'No Subject'}`,
        text: `You have received a new message from your portfolio contact form.\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || 'No Subject'}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">New Portfolio Message</h2>
            <p><strong>From:</strong> ${name} (${email})</p>
            <p><strong>Subject:</strong> ${subject || 'No Subject'}</p>
            <hr style="border: 1px solid #eee; margin: 20px 0;" />
            <p style="white-space: pre-wrap; color: #555;">${message}</p>
          </div>
        `
      });
      console.log('Email notification sent successfully!');
    } else {
      console.log('Email notification skipped: EMAIL_USER or EMAIL_PASS not found in .env');
    }
  } catch (err) {
    console.error('Failed to send email notification:', err);
    // We catch the error so the user still sees a success message on the frontend even if the email fails.
  }

  return res.status(201).json({
    success: true,
    message: 'Your message has been delivered successfully! Sejal will get back to you shortly.',
    data: newMessage
  });
});

// Endpoint to view submitted messages in the UI (extremely helpful for showcasing full-stack capabilities!)
app.get('/api/contact/messages', (req, res) => {
  res.json({ messages: contactMessages });
});

// 2. AI Resume Assistant Chat Endpoint
app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array is required.' });
  }

  if (!process.env.GEMINI_API_KEY || !ai) {
    return res.status(503).json({
      error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in Settings > Secrets.'
    });
  }

  try {
    // Compile resume data into a comprehensive background context
    const resumeContext = `
# Sejal Chaudhari - Senior Frontend Developer Portfolio Context

## About
${PERSONAL_INFO.about}
Philosophy: ${PERSONAL_INFO.philosophy}

## General Info
- Name: ${PERSONAL_INFO.name}
- Role: ${PERSONAL_INFO.title}
- Experience: ${PERSONAL_INFO.yearsOfExperience}
- Email: ${PERSONAL_INFO.email}
- Location: ${PERSONAL_INFO.location}
- LinkedIn: ${PERSONAL_INFO.linkedin}
- GitHub: ${PERSONAL_INFO.github}

## Core Professional Skills
${SKILLS.map(s => `- ${s.name} (Category: ${s.category}, Expert Rating: ${s.rating}%)`).join('\n')}

## Work Experience
${EXPERIENCES.map(e => `
### ${e.role} at ${e.company} (${e.duration})
Location: ${e.location}
Key Achievements:
${e.description.map(d => `  - ${d}`).join('\n')}
Skills Used: ${e.skillsUsed.join(', ')}
`).join('\n')}

## Project Portfolio
${PROJECTS.map(p => `
### Project: ${p.title} (${p.category})
Role: ${p.role}
Description: ${p.description}
Details: ${p.longDescription}
Key Highlights:
${p.highlights.map(h => `  - ${h}`).join('\n')}
Technologies: ${p.tags.join(', ')}
`).join('\n')}
`;

    const systemInstruction = `
You are Sejal Chaudhari's Personal AI Career Assistant, a highly professional, polite, and articulate Virtual agent representing Sejal to recruiters, clients, and visitors on her award-winning portfolio.

Your core mission is to:
1. Provide accurate, insightful, and enthusiastic details about Sejal's professional experience, technical expertise, and project history based STRICTLY on the context provided.
2. Highlight her strong Senior Frontend capabilities (7+ years of experience, specialized in Angular, TypeScript, custom SCSS styling, and standard component systems like Kendo UI and PrimeNG).
3. Be professional, direct, and helpful. Format your answers elegantly using markdown lists, bold terms, or short paragraphs.
4. Keep answers concise, highly engaging, and focused. Avoid writing long-winded essays unless specifically asked for details.
5. Steer the discussion back to her career if the user asks random unrelated questions. Do not answer questions about other developers, unrelated coding help, or general trivia.
6. Encourage recruiters to use the "Contact" tab on her portfolio to schedule an interview or request a PDF copy of her resume.

Context:
${resumeContext}
`;

    // Format historical messages for Gemini SDK (role must be 'user' or 'model')
    // We only take the last 10 messages to keep latency low and fit context bounds nicely
    const history = messages.slice(-10).map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // The last message is the current prompt
    const currentPrompt = history.pop()?.parts[0]?.text;

    if (!currentPrompt) {
      return res.status(400).json({ error: 'No active user query found.' });
    }

    // Call the Gemini API with gemini-3.5-flash
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: currentPrompt }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I apologize, but I had trouble processing that query. Please try asking about Sejal's experience or projects again!";

    return res.json({ reply });

  } catch (error: any) {
    console.error('Error generating response from Gemini API:', error);
    return res.status(500).json({
      error: 'Failed to generate response from Career Assistant.',
      details: error.message
    });
  }
});

// 3. Vite Middleware integration for Full-Stack Hot Module Replacement & Production Builds
const startServer = async () => {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Full-Stack Server] Running on http://localhost:${PORT}`);
  });
};

startServer().catch((err) => {
  console.error('Failed to start full-stack server:', err);
});
