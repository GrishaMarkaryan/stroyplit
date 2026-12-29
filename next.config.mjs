/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    // Каждая страница собирается как папка/index.html, чтобы хостинг открывал её по прямой ссылке
    trailingSlash: true,
    images: {
      unoptimized: true, // если используешь next/image
    },
}; 
  export default nextConfig;