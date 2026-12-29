import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articles = defineCollection({
    loader: glob({ pattern: "*.{md,mdx}", base: "./src/articles" }),
    schema: () =>
        z.object({
            title: z.string(),
            published: z.string(),
        }),
});

export const collections = { articles };
