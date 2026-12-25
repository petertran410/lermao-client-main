import { getMetadata } from '@/utils/helper-server';
import { serverFetch } from '@/utils/server-fetch';
import ArticleListTemplate from '@/components/article-list-template';
import { RECIPE_ROOT_NAME } from '@/utils/const';
import RecipeCategorySections from './_components/recipe-category-sections';
import { NEWS_TYPE, getRecipeRoot } from './_lib/recipe-article';

const SECTION_LIMIT = 3;

const DEFAULT_TITLE = 'Cẩm Nang Pha Chế: Kiến Thức & Công Thức Cho Quán';
const DEFAULT_DESCRIPTION =
  'Cẩm nang pha chế tổng hợp công thức trà trái cây, trà sữa, cách ủ trà và kiến thức nguyên liệu chuyên sâu, giúp chủ quán tối ưu menu và vận hành hiệu quả.';

export async function generateMetadata() {
  const root = await getRecipeRoot();

  return getMetadata({
    title: root?.meta_title || root?.name || DEFAULT_TITLE,
    description: root?.meta_description || root?.description || DEFAULT_DESCRIPTION,
    path: '/cam-nang-pha-che'
  });
}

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
  const [data, root] = await Promise.all([showAll ? null : getRecipeSections(), getRecipeRoot()]);
  const title = root?.name || RECIPE_ROOT_NAME;
  const sections = Array.isArray(data?.sections) ? data.sections : [];

  // Chưa có section nào (chưa tạo danh mục, danh mục chưa có bài, API lỗi) -> giữ danh sách đầy đủ như trước.
  if (sections.length) {
    return (
      <RecipeCategorySections
        title={title}
        topText={root?.top_text}
        bottomContent={root?.bottom_content}
        sections={sections}
        uncategorized={Array.isArray(data.uncategorized) ? data.uncategorized : []}
      />
    );
  }

  return (
    <ArticleListTemplate
      type={NEWS_TYPE}
      title={title}
      topText={root?.top_text}
      bottomContent={root?.bottom_content}
      basePath="/cam-nang-pha-che"
      pageSize={12}
    />
  );
};

export default CongThucPage;
