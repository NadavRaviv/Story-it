import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  title: text("title").notNull().default("Untitled Book"),
  plot: text("plot").default(""),
  characters: text("characters").default(""),
  styling: text("styling").default(""),
  research: text("research").default(""),
  generatedStory: text("generated_story").default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertBookSchema = createInsertSchema(books).omit({
  id: true,
  createdAt: true,
});

export type InsertBook = z.infer<typeof insertBookSchema>;
export type Book = typeof books.$inferSelect;

export type CreateBookRequest = InsertBook;
export type UpdateBookRequest = Partial<InsertBook>;
export type BookResponse = Book;
export type BooksListResponse = Book[];

export const generateStorySchema = z.object({
  wordCount: z.number().min(100).max(10000).default(500)
});
export type GenerateStoryRequest = z.infer<typeof generateStorySchema>;

export * from "./models/chat";
