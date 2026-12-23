import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.addPassthroughCopy("src/assets");
  config.addPassthroughCopy({ public: "/" });
  config.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.md").sort((a, b) => b.date - a.date || (a.data.order ?? 0) - (b.data.order ?? 0)));
  config.addFilter("day", (d) => new Date(d).toISOString().slice(0, 10));
  config.addFilter("longDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }));
  config.addFilter("iso", (d) => new Date(d).toISOString());
  config.addFilter("json", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));
  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: "/devlog/",
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
