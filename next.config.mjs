/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false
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
