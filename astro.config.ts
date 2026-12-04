import {
  defineConfig,
  envField,
  fontProviders,
  svgoOptimizer,
} from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import rehypeCallouts from "rehype-callouts";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "./src/utils/transformers/fileName";
import { rehypeTableWrapper } from "./src/utils/rehypeTableWrapper";
import {
  inlineTocDeprecation,
  rehypeInlineToc,
} from "./src/utils/rehypeInlineToc";
import config from "./astro-paper.config";

export default defineConfig({
  site: config.site.url,
  integrations: [
    mdx(),
    sitemap({
      filter: page =>
        config.features?.showArchives !== false || !/\/archives\/?$/.test(page),
    }),
    inlineTocDeprecation(),
  ],
  i18n: {
    locales: ["zh-CN"],
    defaultLocale: "zh-CN",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // Deprecated: the theme no longer uses remark-toc or remark-collapse. They
    // stay in package.json so a customised config importing them still builds,
    // and are removed in v8.
    processor: unified({
      rehypePlugins: [
        rehypeHeadingIds,
        rehypeInlineToc,
        rehypeCallouts,
        rehypeTableWrapper,
      ],
    }),
    shikiConfig: {
      themes: { light: "min-light", dark: "night-owl" },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({ style: "v2", hideDot: false }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({ matchAlgorithm: "v3" }),
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      // Google Sans Code 已自托管到 src/assets/fonts/，构建无需访问 Google Fonts
      provider: fontProviders.local(),
      name: "Google Sans Code",
      cssVariable: "--font-google-sans-code",
      fallbacks: ["monospace"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/gsc-300-normal.ttf"],
            weight: 300,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/gsc-400-normal.ttf"],
            weight: 400,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/gsc-500-normal.ttf"],
            weight: 500,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/gsc-600-normal.ttf"],
            weight: 600,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/gsc-700-normal.ttf"],
            weight: 700,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/gsc-300-italic.ttf"],
            weight: 300,
            style: "italic",
          },
          {
            src: ["./src/assets/fonts/gsc-400-italic.ttf"],
            weight: 400,
            style: "italic",
          },
          {
            src: ["./src/assets/fonts/gsc-500-italic.ttf"],
            weight: 500,
            style: "italic",
          },
          {
            src: ["./src/assets/fonts/gsc-600-italic.ttf"],
            weight: 600,
            style: "italic",
          },
          {
            src: ["./src/assets/fonts/gsc-700-italic.ttf"],
            weight: 700,
            style: "italic",
          },
        ],
      },
    },
  ],
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
});
