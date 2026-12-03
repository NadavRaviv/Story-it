/**
 * In-memory Notion API. No network and no real token.
 * Run via npm run verify:netlify.
 */
import assert from "node:assert/strict";
import { NotionStorage } from "../server/notion-storage";

process.env.NOTION_API_KEY = "test-notion-key";
delete process.env.NOTION_TOKEN;
process.env.NOTION_BOOKS_DATABASE_ID = "db-books";
process.env.NOTION_IDEAS_DATABASE_ID = "db-ideas";

type Page = {
  id: string;
  created_time: string;
  in_trash: boolean;
  properties: Record<string, unknown>;
  blocks: { richText: string }[];
};

const pages = new Map<string, Page>();
let sequence = 0;
let duplicateNextBookId = false;
const appendCounts: number[] = [];

function richTextContent(value: unknown): string {
  const rich = (value as { rich_text?: { text?: { content?: string }; plain_text?: string }[] } | undefined)
    ?.rich_text;
  const title = (value as { title?: { text?: { content?: string }; plain_text?: string }[] } | undefined)?.title;
  const items = rich ?? title ?? [];
  return items.map((item) => item.plain_text ?? item.text?.content ?? "").join("");
}

function numberValue(properties: Record<string, unknown>, name: string): number | undefined {
  const value = (properties[name] as { number?: number } | undefined)?.number;
  return typeof value === "number" ? value : undefined;
}

function matches(page: Page, filter: { property?: string; number?: { equals?: number } } | undefined): boolean {
  if (!filter?.property || filter.number?.equals === undefined) return true;
  return numberValue(page.properties, filter.property) === filter.number.equals;
}

function dataSource(databaseId: string): string {
  if (databaseId === "db-books") return "ds-books";
  if (databaseId === "db-ideas") return "ds-ideas";
  throw new Error(`unexpected database ${databaseId}`);
}

function pagesForDataSource(dataSourceId: string): Page[] {
  const databaseId = dataSourceId === "ds-books" ? "db-books" : "db-ideas";
  return [...pages.values()].filter((page) => page.properties.__databaseId === databaseId && !page.in_trash);
}

const fetchImpl: typeof fetch = async (input, init) => {
  const url = new URL(String(input));
  assert.equal(url.origin, "https://api.notion.com");
  const headers = new Headers(init?.headers);
  assert.equal(headers.get("authorization"), "Bearer test-notion-key");
  assert.equal(headers.get("notion-version"), "2026-12-01");
  const body = init?.body ? JSON.parse(String(init.body)) as Record<string, unknown> : {};

  if (url.pathname.startsWith("/v1/databases/")) {
    const databaseId = url.pathname.split("/")[3];
    return Response.json({ data_sources: [{ id: dataSource(databaseId) }] });
  }

  if (url.pathname.endsWith("/query")) {
    const dataSourceId = url.pathname.split("/")[3];
    let results = pagesForDataSource(dataSourceId).filter((page) =>
      matches(page, body.filter as { property?: string; number?: { equals?: number } } | undefined),
    );
    const sort = (body.sorts as { property?: string; direction?: string }[] | undefined)?.[0];
    if (sort?.property === "Id") {
      results.sort((a, b) => {
        const delta = (numberValue(a.properties, "Id") ?? 0) - (numberValue(b.properties, "Id") ?? 0);
        return sort.direction === "descending" ? -delta : delta;
      });
    }
    return Response.json({ results, has_more: false, next_cursor: null });
  }

  if (url.pathname === "/v1/pages" && init?.method === "POST") {
    const postedChildren = (body.children as unknown[]) ?? [];
    assert.ok(postedChildren.length <= 100);
    const properties = {
      ...(body.properties as Record<string, unknown>),
      __databaseId: url && (body.parent as { data_source_id?: string }).data_source_id === "ds-books"
        ? "db-books"
        : "db-ideas",
    };
    const created: Page = {
      id: `page-${++sequence}`,
      created_time: new Date(1_700_000_000_000 + sequence * 1000).toISOString(),
      in_trash: false,
      properties,
      blocks: ((body.children as { paragraph?: { rich_text?: { text?: { content?: string } }[] } }[]) ?? []).map(
        (block) => ({ richText: block.paragraph?.rich_text?.[0]?.text?.content ?? "" }),
      ),
    };
    pages.set(created.id, created);
    if (duplicateNextBookId && properties.__databaseId === "db-books") {
      duplicateNextBookId = false;
      const id = numberValue(properties, "Id");
      pages.set(`phantom-${sequence}`, {
        id: `phantom-${sequence}`,
        created_time: new Date(1_600_000_000_000).toISOString(),
        in_trash: false,
        properties: { ...properties, __databaseId: "db-books" },
        blocks: [],
      });
      assert.equal(typeof id, "number");
    }
    return Response.json(created);
  }

  const pageMatch = url.pathname.match(/^\/v1\/pages\/([^/]+)$/);
  if (pageMatch && init?.method === "PATCH") {
    const page = pages.get(pageMatch[1]);
    if (!page) return new Response("missing", { status: 404 });
    if (body.in_trash === true) page.in_trash = true;
    if (body.erase_content === true) page.blocks = [];
    if (body.properties) Object.assign(page.properties, body.properties as Record<string, unknown>);
    return Response.json(page);
  }

  const childrenMatch = url.pathname.match(/^\/v1\/blocks\/([^/]+)\/children$/);
  if (childrenMatch && (!init?.method || init.method === "GET")) {
    const page = pages.get(childrenMatch[1]);
    return Response.json({
      results: (page?.blocks ?? []).map((block) => ({
        type: "paragraph",
        paragraph: { rich_text: [{ plain_text: block.richText }] },
      })),
      has_more: false,
      next_cursor: null,
    });
  }
  if (childrenMatch && init?.method === "PATCH") {
    const page = pages.get(childrenMatch[1]);
    if (!page) return new Response("missing", { status: 404 });
    const children = (body.children as { paragraph?: { rich_text?: { text?: { content?: string } }[] } }[]) ?? [];
    assert.ok(children.length <= 100);
    appendCounts.push(children.length);
    page.blocks.push(
      ...children.map((block) => ({ richText: block.paragraph?.rich_text?.[0]?.text?.content ?? "" })),
    );
    return Response.json({ results: [] });
  }

  return new Response(`unhandled ${init?.method} ${url.pathname}`, { status: 500 });
};

function words(count: number): string {
  return Array.from({ length: count }, () => "story").join(" ");
}

async function main() {
  const storage = new NotionStorage(fetchImpl);

  const created = await storage.createBook({ title: "First" });
  assert.equal(created.id, 1);
  assert.equal(typeof created.id, "number");
  assert.equal(created.title, "First");
  assert.equal(created.storyTitle, "");
  assert.equal(created.generatedStory, "");

  duplicateNextBookId = true;
  const second = await storage.createBook({ title: "Second" });
  assert.equal(second.id, 3);
  assert.equal((await storage.getBook(second.id))?.title, "Second");

  const listed = await storage.getBooks();
  assert.deepEqual(listed.map((book) => book.id), [1, 2, 3]);

  const idea = await storage.addIdea({ bookId: 1, category: "plot", content: "A rabbit" });
  assert.equal(idea.id, 1);
  assert.equal(idea.bookId, 1);
  const other = await storage.addIdea({ bookId: second.id, category: "characters", content: "Luna" });
  assert.equal(other.id, 2);

  const longStory = `${words(10_000)} 🌟`;
  const updated = await storage.updateBook(1, {
    storyTitle: "Moon",
    generatedStory: longStory,
  });
  assert.equal(updated.storyTitle, "Moon");
  assert.equal(updated.generatedStory, longStory);

  const loaded = await storage.getBook(1);
  assert.ok(loaded);
  assert.equal(loaded.generatedStory, longStory);
  assert.equal(loaded.ideas.length, 1);
  assert.equal(loaded.ideas[0].content, "A rabbit");
  assert.equal(loaded.ideas[0].category, "plot");

  const wide = "x".repeat(2000 * 101 + 5);
  await storage.updateBook(second.id, { generatedStory: wide });
  const wideBook = await storage.getBook(second.id);
  assert.equal(wideBook?.generatedStory, wide);
  assert.ok(appendCounts.some((count) => count === 100));
  assert.ok(appendCounts.some((count) => count === 2));

  await storage.deleteIdea(other.id);
  assert.equal((await storage.getBook(second.id))?.ideas.length, 0);

  await storage.deleteBook(1);
  assert.equal(await storage.getBook(1), undefined);
  assert.equal((await storage.getBooks()).some((book) => book.id === 1), false);
  assert.equal((await storage.getBook(second.id))?.ideas.length, 0);

  console.log("verify:notion ok");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
