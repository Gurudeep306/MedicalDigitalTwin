// On GitHub Pages the site lives under /MedicalDigitalTwin, so the workflow sets this. Empty when run locally.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // plain files in "out", so any static host can serve them
  basePath,
};

module.exports = nextConfig;
