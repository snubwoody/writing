// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
    vite: {
        plugins: [tailwindcss()],
    },

    fonts: [
        {
            name: "Work Sans",
            cssVariable: "--font-work-sans",
            provider: fontProviders.google(),
            styles: ["normal"],
            weights: [300, 400, 500, 600, 700],
        },
    ],

    integrations: [mdx()],
});
