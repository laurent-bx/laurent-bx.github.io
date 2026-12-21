import { z } from "astro/zod";
import { defineCollection } from "astro:content";
import { notionLoader } from '@astro-notion/loader';
import {
  notionPageSchema,
  transformedPropertySchema,
  propertySchema,
} from "@astro-notion/loader/schemas";

const notionContent = defineCollection({
  loader: notionLoader({
    auth: import.meta.env.NOTION_TOKEN,
    database_id: import.meta.env.NOTION_DATABASE_ID,
    imageSavePath: 'assets/images/projects',
    sorts: [{ property: 'order', direction: 'descending'}],
  }),
  schema: notionPageSchema({
    properties: z.object({
      project: transformedPropertySchema.title,
      client: transformedPropertySchema.rich_text,
      tags: transformedPropertySchema.rich_text,
      year: transformedPropertySchema.rich_text,
      order: transformedPropertySchema.number,
    }),
  }),
});

export const collections = { notionContent };