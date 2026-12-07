/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Load these from node_modules at runtime instead of bundling them, so
    // @sparticuz/chromium can find its compressed browser in bin/.
    serverComponentsExternalPackages: ["@sparticuz/chromium", "puppeteer-core"],
    // Ship the Chromium binary only with the two routes that can render PDFs.
    // ...and keep it (and puppeteer) out of every other route. pdf.js is
    // loaded with a dynamic import, which the tracer still follows.
    outputFileTracingExcludes: {
      "/api/!(preview|digest)": [
        "./node_modules/@sparticuz/chromium/**",
        "./node_modules/puppeteer-core/**",
        "./node_modules/@puppeteer/**",
        "./node_modules/chromium-bidi/**",
      ],
    },
    outputFileTracingIncludes: {
      "/api/preview": ["./node_modules/@sparticuz/chromium/bin/**"],
      "/api/digest": ["./node_modules/@sparticuz/chromium/bin/**"],
    },
  },
};

export default nextConfig;
