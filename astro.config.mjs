import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import rehypeSanitize from "rehype-sanitize";

const sanitize = rehypeSanitize();
const sanitizeMarkdown = {
  name: "sanitize-markdown",
  after(root, context) {
    context.replaceNode(root, sanitize(root));
  },
};

const externalLinks = {
  name: "external-links",
  element: {
    filter: ["a"],
    visit(node, context) {
      const href = node.properties.href;
      if (typeof href === "string" && /^(?:https?:|\/\/)/i.test(href.trimStart())) {
        context.setProperty(node, "target", "_blank");
        context.setProperty(node, "rel", ["noopener", "noreferrer"]);
      }
    },
  },
};

export default defineConfig({
  // TODO: カスタムドメインを決めたら変更する。
  site: "https://nanairo-portfolio.nanairo2743.workers.dev",
  output: "static",
  integrations: [sitemap()],
  markdown: {
    syntaxHighlight: false,
    // Astro 付属の Sätteri で生 HTML を構造化し、出力前にサニタイズする。
    processor: satteri({
      features: { rawHtml: true },
      hastPlugins: [sanitizeMarkdown, externalLinks],
    }),
  },
  vite: {
    build: {
      // CSP に合わせて処理済みのスクリプトを外部ファイルにする。
      assetsInlineLimit: 0,
    },
  },
});
