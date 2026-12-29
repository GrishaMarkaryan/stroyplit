/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    // Каждая страница собирается как папка/index.html, чтобы хостинг открывал её по прямой ссылке
    trailingSlash: true,
    images: {
      // Статический сайт не умеет сжимать фото на лету, поэтому копии готовит scripts/images.mjs
      loader: 'custom',
      loaderFile: './app/_lib/image-loader.ts',
      deviceSizes: [400, 800, 1600],
      imageSizes: [],
    },
};

export default nextConfig;
