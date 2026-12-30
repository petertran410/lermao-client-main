/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false
  },
  images: {
    // Giữ ảnh đã nén 31 ngày: thay ảnh thì đặt tên file mới, đừng chép đè.
    minimumCacheTTL: 2678400,
    // Ảnh bài viết từ CMS (khớp IMAGE_HOSTS trong utils/workshop-events.js).
    remotePatterns: [
      { protocol: 'https', hostname: 'api.hisweetievietnam.com' },
      { protocol: 'https', hostname: 'media.hisweetievietnam.com' }
    ]
  },
  // /cong-thuc-pha-che đổi thành /cam-nang-pha-che: 308 giữ link/SEO cũ (trang tổng, danh mục, bài viết, query).
  // Chạy trước middleware nên URL cũ không bị route validation đưa về trang chủ.
  async redirects() {
    return [
      {
        source: '/cong-thuc-pha-che/:path*',
        destination: '/cam-nang-pha-che/:path*',
        permanent: true
      }
    ];
  },
  async rewrites() {
    return [
      {
        source: '/media-proxy/:path*',
        destination: 'https://media.hisweetievietnam.com/:path*'
      }
    ];
  }
};

export default nextConfig;
