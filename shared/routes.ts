import { z } from 'zod';
import { insertBookSchema, books, generateStorySchema } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  books: {
    list: {
      method: 'GET' as const,
      path: '/api/books' as const,
      responses: {
        200: z.array(z.custom<typeof books.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/books/:id' as const,
      responses: {
        200: z.custom<typeof books.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/books' as const,
      input: insertBookSchema.partial(),
      responses: {
        201: z.custom<typeof books.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/books/:id' as const,
      input: insertBookSchema.partial(),
      responses: {
        200: z.custom<typeof books.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/books/:id' as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
    generateStory: {
      method: 'POST' as const,
      path: '/api/books/:id/generate' as const,
      input: generateStorySchema,
      responses: {
        200: z.custom<typeof books.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    addIdea: {
      method: 'POST' as const,
      path: '/api/books/:id/ideas' as const,
      input: z.object({
        category: z.enum(["plot", "characters", "styling", "research", "pacing", "dialogue", "conflict", "worldbuilding", "pointofview", "symbolism", "theme", "sensorydetails", "tension", "characterarc"]),
        content: z.string().min(1)
      }),
      responses: {
        201: z.custom<any>(),
        400: errorSchemas.validation,
      }
    },
    deleteIdea: {
      method: 'DELETE' as const,
      path: '/api/ideas/:ideaId' as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      }
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type BookUpdateInput = z.infer<typeof api.books.update.input>;
export type GenerateStoryInput = z.infer<typeof api.books.generateStory.input>;
