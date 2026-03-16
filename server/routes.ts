import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { registerChatRoutes } from "./replit_integrations/chat";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // We can register standard chat integration routes just in case, but 
  // our custom generate storyline endpoint is the main AI usage.
  registerChatRoutes(app);

  app.get(api.books.list.path, async (req, res) => {
    try {
      const allBooks = await storage.getBooks();
      res.json(allBooks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch books" });
    }
  });

  app.get(api.books.get.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const book = await storage.getBook(id);
      if (!book) {
        return res.status(404).json({ message: "Book not found" });
      }
      res.json(book);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch book" });
    }
  });

  app.post(api.books.create.path, async (req, res) => {
    try {
      const input = api.books.create.input.parse(req.body);
      const book = await storage.createBook(input as any);
      res.status(201).json(book);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: error.errors[0].message,
          field: error.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Failed to create book" });
    }
  });

  app.put(api.books.update.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const input = api.books.update.input.parse(req.body);
      
      const existing = await storage.getBook(id);
      if (!existing) {
        return res.status(404).json({ message: "Book not found" });
      }

      const book = await storage.updateBook(id, input);
      res.json(book);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: error.errors[0].message,
          field: error.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Failed to update book" });
    }
  });

  app.delete(api.books.delete.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const existing = await storage.getBook(id);
      if (!existing) {
        return res.status(404).json({ message: "Book not found" });
      }
      
      await storage.deleteBook(id);
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete book" });
    }
  });

  app.post(api.books.generateStory.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const input = api.books.generateStory.input.parse(req.body);
      
      const bookData = await storage.getBook(id);
      if (!bookData) {
        return res.status(404).json({ message: "Book not found" });
      }

      const getCategoryContent = (cat: string) => 
        bookData.ideas.filter(i => i.category === cat).map(i => `- ${i.content}`).join("\n");

      const prompt = `You are an expert story crafter. I am going to give you my ideas for a book.
Please cook me a story that incorporates ALL of this information:

Birdeye View Plot:
${getCategoryContent('plot')}

Characters:
${getCategoryContent('characters')}

Styling/Tone:
${getCategoryContent('styling')}

Research Notes:
${getCategoryContent('research')}

The user has requested the story to be approximately ${input.wordCount} words long.
${input.extraInstructions ? `\nAdditional instructions: ${input.extraInstructions}` : ""}
Please write the complete storyline now. Format it nicely with markdown.`;

      const aiResponse = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [{ role: "user", content: prompt }],
        max_completion_tokens: 8192,
      });

      const story = aiResponse.choices[0]?.message?.content || "";

      // Generate a short title from the story
      let storyTitle = "";
      try {
        const titleResponse = await openai.chat.completions.create({
          model: "gpt-5.2",
          messages: [{ role: "user", content: `Create a short, compelling story title (3-7 words max) for this story. Return only the title, nothing else:\n\n${story.slice(0, 800)}` }],
          max_completion_tokens: 30,
        });
        storyTitle = titleResponse.choices[0]?.message?.content?.trim().replace(/^["']+|["']+$/g, "") || "";
      } catch (e) {
        // title generation is non-critical, continue without it
      }

      // Save the generated story and title back to the book
      const updatedBook = await storage.updateBook(id, { generatedStory: story, storyTitle });
      
      res.json(updatedBook);
    } catch (error) {
      console.error("Story generation error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: error.errors[0].message,
          field: error.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Failed to generate story" });
    }
  });

  app.post(api.books.addIdea.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const input = api.books.addIdea.input.parse(req.body);
      const idea = await storage.addIdea({ ...input, bookId: id });
      res.status(201).json(idea);
    } catch (error) {
      res.status(400).json({ message: "Invalid idea data" });
    }
  });

  app.delete(api.books.deleteIdea.path, async (req, res) => {
    try {
      const id = parseInt(req.params.ideaId);
      await storage.deleteIdea(id);
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete idea" });
    }
  });

  // Kids bedtime story generation
  app.post("/api/kids/generate", async (req, res) => {
    try {
      const { hero, setting, adventure, magicalFriend } = req.body;
      if (!hero || !setting || !adventure) {
        return res.status(400).json({ message: "Missing required fields" });
      }
      const prompt = `Write a calming, sweet bedtime story for young children. It must be approximately 200 words long. The story should include:
- Hero: ${hero}
- Setting: ${setting}
- Adventure: ${adventure}${magicalFriend ? `\n- Magical friend/creature: ${magicalFriend}` : ""}

Write a complete, soothing bedtime story that ends peacefully with the hero drifting off to sleep. Use simple, beautiful, gentle language perfect for reading aloud at bedtime. Format it as a continuous flowing story — no chapter headings, just paragraphs. Make it feel magical and dreamy.`;

      const aiResponse = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [{ role: "user", content: prompt }],
        max_completion_tokens: 600,
      });

      const story = aiResponse.choices[0]?.message?.content || "";
      res.json({ story });
    } catch (error) {
      console.error("Kids story generation error:", error);
      res.status(500).json({ message: "Failed to generate story" });
    }
  });

  // Kids TTS — converts story text to calming audio
  app.post("/api/kids/tts", async (req, res) => {
    try {
      const { text } = req.body;
      if (!text) return res.status(400).json({ message: "No text provided" });

      const response = await openai.audio.speech.create({
        model: "tts-1",
        voice: "nova",
        input: text,
        speed: 0.85,
      });

      const buffer = Buffer.from(await response.arrayBuffer());
      res.setHeader("Content-Type", "audio/mpeg");
      res.send(buffer);
    } catch (error) {
      console.error("TTS error:", error);
      res.status(500).json({ message: "Failed to generate audio" });
    }
  });

  return httpServer;
}
