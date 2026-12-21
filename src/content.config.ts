import { z } from "astro/zod";
import { defineCollection } from "astro:content";
import { notionLoader, fileToImageAsset } from '@astro-notion/loader';
import {
  notionPageSchema,
  transformedPropertySchema,
} from "@astro-notion/loader/schemas";

const notionContent = defineCollection({
  loader: notionLoader({
    auth: import.meta.env.NOTION_TOKEN,
    data_source_id: import.meta.env.NOTION_DATABASE_ID,
    imageSavePath: 'assets/images/projects',
    cacheImageInData: true,
    rootSourceAlias: '../..',
    sorts: [{ property: 'order', direction: 'descending'}],
  }),
  schema: ({image}) => {
    const notionSchema = notionPageSchema({
      properties: z.object({
        project: transformedPropertySchema.title,
        client: transformedPropertySchema.rich_text,
        tags: transformedPropertySchema.rich_text,
        year: transformedPropertySchema.rich_text,
        order: transformedPropertySchema.number,
      })
    });

    return notionSchema.extend({
      cover: z.object({
        file: z.object({
          url: image()
        })
      })
    });
  }
});

export const collections = { notionContent };