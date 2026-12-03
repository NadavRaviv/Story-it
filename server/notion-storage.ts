import type {
  Book,
  BookIdea,
  InsertBook,
  InsertBookIdea,
  UpdateBookRequest,
} from "@shared/schema";
import { readEnv } from "./env";

const NOTION_VERSION = "2026-12-01";
const NOTION_ORIGIN = "https://api.notion.com";
const RICH_TEXT_LIMIT = 2000;
const BLOCKS_PER_REQUEST = 100;

const BOOK_PROPERTIES = ["Title", "Id", "Story title"] as const;
const IDEA_PROPERTIES = ["Title", "Id", "Book id", "Category", "Content"] as const;

type FetchImpl = typeof fetch;

type NotionConfig = {
  token: string;
  booksDatabaseId: string;
  ideasDatabaseId: string;
};

type RichText = {
  type?: string;
  plain_text?: string;
  text?: { content?: string };
};

type NotionPage = {
  id: string;
  created_time: string;
  in_trash?: boolean;
  is_archived?: boolean;
  properties: Record<string, unknown>;
};

/**
 * https://developers.notion.com/guides/get-started/quickstart uses NOTION_API_KEY.
 * https://developers.notion.com/guides/authorization/overview still initializes the
 * client with NOTION_TOKEN. Prefer the quickstart name, then the authorization guide.
 */
export function resolveNotionConfig(): NotionConfig {
  const token = readEnv("NOTION_API_KEY") || readEnv("NOTION_TOKEN");
  const booksDatabaseId = readEnv("NOTION_BOOKS_DATABASE_ID");
  const ideasDatabaseId = readEnv("NOTION_IDEAS_DATABASE_ID");
  if (!token || !booksDatabaseId || !ideasDatabaseId) {
    throw new Error(
      "NOTION_API_KEY (or NOTION_TOKEN), NOTION_BOOKS_DATABASE_ID, and NOTION_IDEAS_DATABASE_ID must be set.",
    );
  }
  return { token, booksDatabaseId, ideasDatabaseId };
}

export function chunkText(text: string, size = RICH_TEXT_LIMIT): string[] {
  if (!text) return [];
  const chars = Array.from(text);
  const chunks: string[] = [];
  for (let index = 0; index < chars.length; index += size) {
    chunks.push(chars.slice(index, index + size).join(""));
  }
  return chunks;
}

function richText(content: string): RichText[] {
  return chunkText(content).map((text) => ({ type: "text", text: { content: text } }));
}

function paragraphBlocks(content: string): unknown[] {
  return chunkText(content).map((text) => ({
    object: "block",
    type: "paragraph",
    paragraph: { rich_text: [{ type: "text", text: { content: text } }] },
  }));
}

function plainText(value: unknown): string {
  if (!Array.isArray(value)) return "";
  return value
    .map((item: RichText) => item.plain_text ?? item.text?.content ?? "")
    .join("");
}

function propertyNumber(properties: Record<string, unknown>, name: string): number | undefined {
  const property = properties[name] as { number?: number | null } | undefined;
  const value = property?.number;
  return typeof value === "number" ? value : undefined;
}

export class NotionStorage {
  private readonly dataSourceIds = new Map<string, string>();

  constructor(private readonly fetchImpl: FetchImpl = globalThis.fetch) {}

  async getBooks(): Promise<Book[]> {
    const config = resolveNotionConfig();
    const pages = await this.queryAll(config.booksDatabaseId, BOOK_PROPERTIES, {
      sorts: [{ property: "Id", direction: "ascending" }],
    });
    return pages.map((page) => this.bookFromPage(page, ""));
  }

  async getBook(id: number): Promise<(Book & { ideas: BookIdea[] }) | undefined> {
    const config = resolveNotionConfig();
    const page = await this.findByNumber(config.booksDatabaseId, "Id", id, BOOK_PROPERTIES);
    if (!page) return undefined;
    const story = await this.readBody(page.id);
    const ideaPages = await this.queryAll(config.ideasDatabaseId, IDEA_PROPERTIES, {
      filter: { property: "Book id", number: { equals: id } },
      sorts: [{ property: "Id", direction: "ascending" }],
    });
    return {
      ...this.bookFromPage(page, story),
      ideas: ideaPages.map((idea) => this.ideaFromPage(idea)),
    };
  }

  async createBook(insertBook: InsertBook): Promise<Book> {
    const config = resolveNotionConfig();
    const title = insertBook.title ?? "Untitled Book";
    const storyTitle = insertBook.storyTitle ?? "";
    const generatedStory = insertBook.generatedStory ?? "";
    const page = await this.createWithNumericId(config.booksDatabaseId, BOOK_PROPERTIES, (id) => ({
      properties: {
        Title: { title: richText(title) },
        Id: { number: id },
        "Story title": { rich_text: richText(storyTitle) },
      },
      children: paragraphBlocks(generatedStory),
    }));
    return this.bookFromPage(page, generatedStory);
  }

  async updateBook(id: number, updates: UpdateBookRequest): Promise<Book> {
    const config = resolveNotionConfig();
    const existing = await this.findByNumber(config.booksDatabaseId, "Id", id, BOOK_PROPERTIES);
    if (!existing) {
      throw new Error("Book not found");
    }
    const properties: Record<string, unknown> = {};
    if (updates.title !== undefined) properties.Title = { title: richText(updates.title) };
    if (updates.storyTitle !== undefined) {
      properties["Story title"] = { rich_text: richText(updates.storyTitle) };
    }
    if (Object.keys(properties).length > 0) {
      await this.request(`/v1/pages/${existing.id}`, {
        method: "PATCH",
        body: JSON.stringify({ properties }),
      });
    }
    let story = await this.readBody(existing.id);
    if (updates.generatedStory !== undefined) {
      story = updates.generatedStory ?? "";
      await this.request(`/v1/pages/${existing.id}`, {
        method: "PATCH",
        body: JSON.stringify({ erase_content: true }),
      });
      await this.appendBlocks(existing.id, paragraphBlocks(story));
    }
    const refreshed = await this.findByNumber(config.booksDatabaseId, "Id", id, BOOK_PROPERTIES);
    return this.bookFromPage(refreshed ?? existing, story);
  }

  async deleteBook(id: number): Promise<void> {
    const config = resolveNotionConfig();
    const book = await this.findByNumber(config.booksDatabaseId, "Id", id, BOOK_PROPERTIES);
    if (!book) return;
    const ideas = await this.queryAll(config.ideasDatabaseId, IDEA_PROPERTIES, {
      filter: { property: "Book id", number: { equals: id } },
    });
    for (const idea of ideas) {
      await this.trashPage(idea.id);
    }
    await this.trashPage(book.id);
  }

  async addIdea(idea: InsertBookIdea): Promise<BookIdea> {
    const config = resolveNotionConfig();
    const page = await this.createWithNumericId(config.ideasDatabaseId, IDEA_PROPERTIES, (id) => ({
      properties: {
        Title: { title: richText(idea.category) },
        Id: { number: id },
        "Book id": { number: idea.bookId },
        Category: { select: { name: idea.category } },
        Content: { rich_text: richText(idea.content) },
      },
    }));
    return this.ideaFromPage(page, idea.content);
  }

  async deleteIdea(id: number): Promise<void> {
    const config = resolveNotionConfig();
    const idea = await this.findByNumber(config.ideasDatabaseId, "Id", id, IDEA_PROPERTIES);
    if (!idea) return;
    await this.trashPage(idea.id);
  }

  private bookFromPage(page: NotionPage, generatedStory: string): Book {
    return {
      id: propertyNumber(page.properties, "Id") ?? 0,
      title: plainText((page.properties.Title as { title?: RichText[] } | undefined)?.title) || "Untitled Book",
      storyTitle: plainText(
        (page.properties["Story title"] as { rich_text?: RichText[] } | undefined)?.rich_text,
      ),
      generatedStory,
      createdAt: new Date(page.created_time),
    };
  }

  private ideaFromPage(page: NotionPage, contentOverride?: string): BookIdea {
    const content =
      contentOverride ??
      plainText((page.properties.Content as { rich_text?: RichText[] } | undefined)?.rich_text);
    const category = (page.properties.Category as { select?: { name?: string } } | undefined)?.select
      ?.name;
    return {
      id: propertyNumber(page.properties, "Id") ?? 0,
      bookId: propertyNumber(page.properties, "Book id") ?? 0,
      category: category as BookIdea["category"],
      content,
      createdAt: new Date(page.created_time),
    };
  }

  private async createWithNumericId(
    databaseId: string,
    propertiesToRead: readonly string[],
    build: (id: number) => { properties: Record<string, unknown>; children?: unknown[] },
  ): Promise<NotionPage> {
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const nextId = (await this.maxNumber(databaseId, propertiesToRead)) + 1;
      const body = build(nextId);
      const firstChildren = (body.children ?? []).slice(0, BLOCKS_PER_REQUEST);
      const rest = (body.children ?? []).slice(BLOCKS_PER_REQUEST);
      const created = await this.request<NotionPage>("/v1/pages", {
        method: "POST",
        body: JSON.stringify({
          parent: {
            type: "data_source_id",
            data_source_id: await this.dataSourceId(databaseId),
          },
          properties: body.properties,
          children: firstChildren,
        }),
      });
      if (rest.length > 0) await this.appendBlocks(created.id, rest);
      const matches = await this.queryAll(databaseId, propertiesToRead, {
        filter: { property: "Id", number: { equals: nextId } },
      });
      const winner = [...matches].sort((a, b) => a.created_time.localeCompare(b.created_time))[0];
      if (winner?.id === created.id) return created;
      await this.trashPage(created.id);
    }
    throw new Error("Could not allocate a unique numeric id");
  }

  private async maxNumber(databaseId: string, propertiesToRead: readonly string[]): Promise<number> {
    const pages = await this.queryAll(databaseId, propertiesToRead, {
      sorts: [{ property: "Id", direction: "descending" }],
      page_size: 1,
    });
    return propertyNumber(pages[0]?.properties ?? {}, "Id") ?? 0;
  }

  private async findByNumber(
    databaseId: string,
    property: string,
    value: number,
    propertiesToRead: readonly string[],
  ): Promise<NotionPage | undefined> {
    const pages = await this.queryAll(databaseId, propertiesToRead, {
      filter: { property, number: { equals: value } },
      page_size: 1,
    });
    return pages[0];
  }

  private async queryAll(
    databaseId: string,
    propertiesToRead: readonly string[],
    body: Record<string, unknown>,
  ): Promise<NotionPage[]> {
    const dataSourceId = await this.dataSourceId(databaseId);
    const params = new URLSearchParams();
    for (const property of propertiesToRead) params.append("filter_properties", property);
    const pages: NotionPage[] = [];
    let cursor: string | undefined;
    do {
      const payload: Record<string, unknown> = { result_type: "page", page_size: 100, ...body };
      if (cursor) payload.start_cursor = cursor;
      const response = await this.request<{
        results: NotionPage[];
        has_more: boolean;
        next_cursor: string | null;
      }>(`/v1/data_sources/${dataSourceId}/query?${params.toString()}`, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      pages.push(...response.results.filter((page) => !page.in_trash && !page.is_archived));
      const requestedSize = typeof body.page_size === "number" ? body.page_size : 100;
      if (requestedSize === 1) break;
      cursor = response.has_more ? response.next_cursor ?? undefined : undefined;
    } while (cursor);
    return pages;
  }

  private async dataSourceId(databaseId: string): Promise<string> {
    const cached = this.dataSourceIds.get(databaseId);
    if (cached) return cached;
    const database = await this.request<{ data_sources?: { id: string }[] }>(
      `/v1/databases/${databaseId}`,
    );
    const id = database.data_sources?.[0]?.id;
    if (!id) throw new Error(`Notion database ${databaseId} has no data source`);
    this.dataSourceIds.set(databaseId, id);
    return id;
  }

  private async readBody(pageId: string): Promise<string> {
    const chunks: string[] = [];
    let cursor: string | undefined;
    do {
      const params = new URLSearchParams({ page_size: "100" });
      if (cursor) params.set("start_cursor", cursor);
      const response = await this.request<{
        results: {
          type?: string;
          in_trash?: boolean;
          paragraph?: { rich_text?: RichText[] };
        }[];
        has_more: boolean;
        next_cursor: string | null;
      }>(`/v1/blocks/${pageId}/children?${params.toString()}`);
      for (const block of response.results) {
        if (block.in_trash || block.type !== "paragraph") continue;
        chunks.push(plainText(block.paragraph?.rich_text));
      }
      cursor = response.has_more ? response.next_cursor ?? undefined : undefined;
    } while (cursor);
    return chunks.join("");
  }

  private async appendBlocks(pageId: string, blocks: unknown[]): Promise<void> {
    for (let index = 0; index < blocks.length; index += BLOCKS_PER_REQUEST) {
      await this.request(`/v1/blocks/${pageId}/children`, {
        method: "PATCH",
        body: JSON.stringify({ children: blocks.slice(index, index + BLOCKS_PER_REQUEST) }),
      });
    }
  }

  private async trashPage(pageId: string): Promise<void> {
    await this.request(`/v1/pages/${pageId}`, {
      method: "PATCH",
      body: JSON.stringify({ in_trash: true }),
    });
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const { token } = resolveNotionConfig();
    const response = await this.fetchImpl(`${NOTION_ORIGIN}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error(`Notion request failed (${response.status})`);
    }
    return (await response.json()) as T;
  }
}
