import { getArticleRoot } from '@/utils/article-root';
import { ARTICLE_ROOT_NAMES } from '@/utils/const';
import { getMetadata } from '@/utils/helper-server';
import ArticleListTemplate from '@/components/article-list-template';

const NEWS_TYPE = 'NEWS';
const DEFAULT_TITLE = 'Tin tức | Gấu Lermao';

// Nội dung sửa trong CMS (Danh mục bài viết), thiếu thì dùng mặc định.
export async function generateMetadata() {
  const root = await getArticleRoot(NEWS_TYPE);

  return getMetadata({
    title: root?.meta_title || root?.name || DEFAULT_TITLE,
    description: root?.meta_description || root?.description || undefined,
    path: '/tin-tuc'
  });
}

const TinTucPage = async () => {
  const root = await getArticleRoot(NEWS_TYPE);

  return (
    <ArticleListTemplate
      type={NEWS_TYPE}
      title={root?.name || ARTICLE_ROOT_NAMES[NEWS_TYPE]}
      topText={root?.top_text}
      bottomContent={root?.bottom_content}
      basePath="/tin-tuc"
      pageSize={12}
    />
  );
};

export default TinTucPage;
