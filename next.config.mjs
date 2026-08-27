/** @type {import('next').NextConfig} */

// GitHub Pages serves a project repo from /<repo>, so the whole site has to be
// built under that prefix. Set NEXT_PUBLIC_BASE_PATH="" (or unset it) when
// deploying to a custom domain or any host that serves from the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  // Static export: `npm run build` emits a self-contained ./out folder that can
  // be dropped on GitHub Pages, Hostinger, Netlify, Vercel, cPanel — anywhere.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
