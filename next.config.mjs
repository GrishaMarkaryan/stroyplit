/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
      return [
        {
          source: '/yandex_6b19dac3327e96af.html',
          destination: '/yandex_6b19dac3327e96af.html',
        },
      ];
    },
    output: 'export',
    // Каждая страница собирается как папка/index.html, чтобы хостинг открывал её по прямой ссылке
    trailingSlash: true,
    images: {
      unoptimized: true, // если используешь next/image
    },
}; 
  export default nextConfig;