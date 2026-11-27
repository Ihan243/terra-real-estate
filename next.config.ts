import type { NextConfig } from "next";

// Serve the compact stylesheet with the initial HTML to avoid a blocking round trip.
const config: NextConfig = { experimental: { inlineCss: true } };
export default config;
