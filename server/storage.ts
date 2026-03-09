import { db } from "./db";
import { books, bookIdeas, type InsertBook, type Book, type UpdateBookRequest, type InsertBookIdea, type BookIdea } from "@shared/schema";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getBooks(): Promise<Book[]>;
  getBook(id: number): Promise<(Book & { ideas: BookIdea[] }) | undefined>;
  createBook(book: InsertBook): Promise<Book>;
  updateBook(id: number, updates: UpdateBookRequest): Promise<Book>;
  deleteBook(id: number): Promise<void>;
  addIdea(idea: InsertBookIdea): Promise<BookIdea>;
  deleteIdea(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getBooks(): Promise<Book[]> {
    return await db.select().from(books);
  }

  async getBook(id: number): Promise<(Book & { ideas: BookIdea[] }) | undefined> {
    const [book] = await db.select().from(books).where(eq(books.id, id));
    if (!book) return undefined;
    const ideas = await db.select().from(bookIdeas).where(eq(bookIdeas.bookId, id));
    return { ...book, ideas };
  }

  async createBook(insertBook: InsertBook): Promise<Book> {
    const [book] = await db.insert(books).values(insertBook).returning();
    return book;
  }

  async updateBook(id: number, updates: UpdateBookRequest): Promise<Book> {
    const [book] = await db.update(books).set(updates).where(eq(books.id, id)).returning();
    return book;
  }

  async deleteBook(id: number): Promise<void> {
    await db.delete(books).where(eq(books.id, id));
  }

  async addIdea(idea: InsertBookIdea): Promise<BookIdea> {
    const [newIdea] = await db.insert(bookIdeas).values(idea).returning();
    return newIdea;
  }

  async deleteIdea(id: number): Promise<void> {
    await db.delete(bookIdeas).where(eq(bookIdeas.id, id));
  }
}

export const storage = new DatabaseStorage();
