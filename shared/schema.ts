import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  title: text("title").notNull().default("Untitled Book"),
  storyTitle: text("story_title").default(""),
  generatedStory: text("generated_story").default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bookIdeas = pgTable("book_ideas", {
  id: serial("id").primaryKey(),
  bookId: integer("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  category: text("category", { enum: ["plot", "characters", "styling", "research", "pacing", "dialogue", "conflict", "worldbuilding", "pointofview", "symbolism", "theme", "sensorydetails", "tension", "characterarc"] }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertBookSchema = createInsertSchema(books).omit({
  id: true,
  createdAt: true,
});

export const insertBookIdeaSchema = createInsertSchema(bookIdeas).omit({
  id: true,
  createdAt: true,
});

export type InsertBook = z.infer<typeof insertBookSchema>;
export type Book = typeof books.$inferSelect;
export type BookIdea = typeof bookIdeas.$inferSelect;
export type InsertBookIdea = z.infer<typeof insertBookIdeaSchema>;

export type CreateBookRequest = InsertBook;
export type UpdateBookRequest = Partial<InsertBook>;
export type BookResponse = Book;
export type BooksListResponse = Book[];

export const generateStorySchema = z.object({
  wordCount: z.number().min(100).max(10000).default(500),
  extraInstructions: z.string().optional()
});
export type GenerateStoryRequest = z.infer<typeof generateStorySchema>;

export * from "./models/chat";
