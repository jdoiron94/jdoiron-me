/** @type {import("prettier").Config} */
export default {
  semi: false,
  plugins: ["prettier-plugin-astro"],
  // Matches `compressHTML: true` in astro.config.mjs, so formatting never changes what a page renders.
  astroCompressHTML: true,
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],
}
