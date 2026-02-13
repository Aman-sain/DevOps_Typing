/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    output: 'export', // Required for GitHub Pages static export
    images: {
        unoptimized: true, // Required for static export
    },
    // Uncomment and set basePath if deploying to a subdirectory
    // basePath: '/DevOps_Typing',
}

module.exports = nextConfig
