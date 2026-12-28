import { getArticleRoot } from '@/utils/article-root';
import { ARTICLE_ROOT_NAMES } from '@/utils/const';
import { getMetadata } from '@/utils/helper-server';
import ArticleListTemplate from '@/components/article-list-template';

const NEWS_TYPE = 'WORKSHOP';
const DEFAULT_TITLE = 'Workshop Pha Chế | Gấu Lermao';
const DEFAULT_DESCRIPTION =
  'Thông tin workshop pha chế đồ uống từ Gấu Lermao. Các buổi workshop thực hành, đào tạo pha chế chuyên nghiệp trên toàn quốc.';

// Nội dung sửa trong CMS (Danh mục bài viết), thiếu thì dùng mặc định.
export async function generateMetadata() {
  const root = await getArticleRoot(NEWS_TYPE);

  return getMetadata({
    title: root?.meta_title || root?.name || DEFAULT_TITLE,
    description: root?.meta_description || root?.description || DEFAULT_DESCRIPTION,
    path: '/workshop-pha-che'
  });
}

const WorkshopPage = async () => {
  const root = await getArticleRoot(NEWS_TYPE);

  return (
    <ArticleListTemplate
      type={NEWS_TYPE}
      title={root?.name || ARTICLE_ROOT_NAMES[NEWS_TYPE]}
      topText={root?.top_text}
      bottomContent={root?.bottom_content}
      basePath="/workshop-pha-che"
      pageSize={12}
    />
  );
};

export default WorkshopPage;
