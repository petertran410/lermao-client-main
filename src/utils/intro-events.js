// Dữ liệu phần "Sự Kiện Đã Tham Gia" ở trang /gioi-thieu. Chỉ gọi phía server (getStaticProps).
import { buildArticlePath } from './helper-server';
import { serverFetchJSON } from './server-fetch';

// Loại bài có trang chi tiết trên lermao (khớp ARTICLE_SECTIONS trong app/sitemap.js).
const BASE_PATHS = {
  WORKSHOP: '/workshop-pha-che',
  CONG_THUC_PHA_CHE: '/cam-nang-pha-che',
  NEWS: '/tin-tuc'
};
const LATEST_TYPE = 'NEWS';
const LATEST_COUNT = 3;
const DEFAULT_IMAGE = '/images/news-default.png';
// Khớp images.remotePatterns trong next.config.mjs: next/image ném lỗi cả trang nếu gặp host chưa khai báo.
const IMAGE_HOSTS = ['api.hisweetievietnam.com', 'media.hisweetievietnam.com'];

const getImage = (imagesUrl) => {
  const src = Array.isArray(imagesUrl) ? imagesUrl[0]?.replace('http://', 'https://') : null;
  try {
    return IMAGE_HOSTS.includes(new URL(src).hostname) ? src : DEFAULT_IMAGE;
  } catch {
    return DEFAULT_IMAGE;
  }
};

const formatDate = (value) => {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { timeZone: 'Asia/Ho_Chi_Minh' });
};

// Chỉ giữ trường cần hiển thị: API trả cả htmlContent, đưa hết vào props sẽ làm HTML rất nặng.
const toEvent = (article) => {
  const date = formatDate(article.createdDate);
  return {
    id: article.id,
    title: article.title,
    href: buildArticlePath(BASE_PATHS[article.type], article),
    when: date ? `Đăng ngày ${date}` : '',
    text: article.description || '',
    image: { src: getImage(article.imagesUrl), alt: article.title, fallback: article.title }
  };
};

// Khung trái = bài ghim trong CMS (loại nào cũng được); bên phải = 3 bài Tin tức mới nhất, trừ bài đang ở khung trái.
// Chưa ghim / API ghim lỗi / bài ghim thuộc loại chưa có trang trên lermao -> bài Tin tức mới nhất lên khung trái.
// API danh sách lỗi -> ném lỗi cho getStaticProps xử lý.
export const getIntroEvents = async () => {
  const [featured, latest] = await Promise.all([
    serverFetchJSON('/api/news/client/featured?limit=1').catch(() => null),
    // Lấy dư 1 bài phòng khi trùng bài ghim.
    serverFetchJSON(`/api/news/client/get-all?type=${LATEST_TYPE}&pageSize=${LATEST_COUNT + 1}&pageNumber=0`)
  ]);

  const articles = (Array.isArray(latest?.content) ? latest.content : []).filter((article) => article?.title);
  const featuredArticle = Array.isArray(featured) ? featured[0] : null;
  const pinned = featuredArticle?.title && BASE_PATHS[featuredArticle.type] ? featuredArticle : articles[0];
  if (!pinned) return null;

  return {
    pinned: toEvent(pinned),
    items: articles
      .filter((article) => article.id !== pinned.id)
      .slice(0, LATEST_COUNT)
      .map(toEvent)
  };
};
