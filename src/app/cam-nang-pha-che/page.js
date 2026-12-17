import { getMetadata } from '@/utils/helper-server';
import { serverFetch } from '@/utils/server-fetch';
import ArticleListTemplate from '@/components/article-list-template';
import RecipeCategorySections from './_components/recipe-category-sections';

const NEWS_TYPE = 'CONG_THUC_PHA_CHE';
const SECTION_LIMIT = 3;

export const metadata = getMetadata({
  title: 'Cẩm Nang Pha Chế: Kiến Thức & Công Thức Cho Quán',
  description:
    'Cẩm nang pha chế tổng hợp công thức trà trái cây, trà sữa, cách ủ trà và kiến thức nguyên liệu chuyên sâu, giúp chủ quán tối ưu menu và vận hành hiệu quả.',
  path: '/cam-nang-pha-che'
});

// { sections: [{ id, name, slug, articles }], uncategorized: [...] }. Lỗi / backend chưa có endpoint -> null.
const getRecipeSections = async () => {
  try {
    const res = await serverFetch(`/api/news-category/client/sections?type=${NEWS_TYPE}&limit=${SECTION_LIMIT}`);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
};

const CongThucPage = async ({ searchParams }) => {
  const { keyword, page, view } = searchParams || {};
  // Tìm kiếm / phân trang / "Xem tất cả" (?view=all) -> danh sách đầy đủ như cũ. Mặc định -> section theo danh mục.
  const showAll = Boolean(keyword || page || view === 'all');
  const data = showAll ? null : await getRecipeSections();
  const sections = Array.isArray(data?.sections) ? data.sections : [];

  // Chưa có section nào (chưa tạo danh mục, danh mục chưa có bài, API lỗi) -> giữ danh sách đầy đủ như trước.
  if (sections.length) {
    return (
      <RecipeCategorySections
        title="Cẩm Nang Pha Chế"
        sections={sections}
        uncategorized={Array.isArray(data.uncategorized) ? data.uncategorized : []}
      />
    );
  }

  return (
    <ArticleListTemplate
      type="CONG_THUC_PHA_CHE"
      title="Cẩm Nang Pha Chế"
      basePath="/cam-nang-pha-che"
      pageSize={12}
    />
  );
};

export default CongThucPage;
