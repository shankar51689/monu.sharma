/** @type {import('next').NextConfig} */
const nextConfig = {
  // A second dev server (e.g. an editor preview) can set NEXT_DIST_DIR so it
  // never shares or overwrites the main `.next` build folder.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
