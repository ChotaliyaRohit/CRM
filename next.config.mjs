/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    distDir: "build",
    eslint: {
        ignoreDuringBuilds: true,
    },
    typescript: {
        // This allows production builds to complete even if there are TypeScript errors.
        ignoreBuildErrors: true,
      },
    //   output: 'export',
    images: {
        unoptimized: true, // This disables the Image Optimization API
    },
    
};
export default nextConfig;
