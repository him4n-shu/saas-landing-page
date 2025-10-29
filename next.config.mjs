import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Explicitly set the workspace root to this project to silence the warning
  outputFileTracingRoot: path.join(process.cwd()),
};

export default nextConfig;
