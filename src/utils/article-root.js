// Chỉ dùng ở server component. Danh mục gốc = nội dung trang tổng của 1 loại bài viết, sửa trong CMS (Danh mục bài viết).
import { cache } from 'react';
import { ARTICLE_ROOT_NAMES } from './const';
import { serverFetch } from './server-fetch';

// cache(): generateMetadata và page dùng chung 1 lần gọi. Chưa tạo / API lỗi -> null, trang dùng nội dung mặc định.
export const getArticleRoot = cache(async (type) => {
  try {
    const res = await serverFetch(`/api/news-category/client/root?type=${type}`);
    return res.ok ? (await res.json())?.root || null : null;
  } catch {
    return null;
  }
});

export const getArticleRootName = async (type) => (await getArticleRoot(type))?.name || ARTICLE_ROOT_NAMES[type];
