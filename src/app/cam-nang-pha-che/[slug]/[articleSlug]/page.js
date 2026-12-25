import { notFound, permanentRedirect } from 'next/navigation';
import { buildArticlePath } from '@/utils/helper-server';
import ArticleDetailClient from '@/components/article-detail-template';
import {
  ARTICLE_FALLBACK_METADATA,
  BASE_PATH,
  NEWS_TYPE,
  buildArticleMetadata,
  getArticle,
  getRecipeRootName
} from '../../_lib/recipe-article';

export async function generateMetadata({ params }) {
  const { articleSlug } = params;

  try {
    const article = await getArticle(articleSlug);
    if (!article) return ARTICLE_FALLBACK_METADATA;
    return buildArticleMetadata(article, buildArticlePath(BASE_PATH, article, articleSlug));
  } catch {
    return ARTICLE_FALLBACK_METADATA;
  }
}

// /cam-nang-pha-che/<danh-mục>/<bài>. Danh mục trên URL phải đúng danh mục hiện tại của bài:
// bài đổi / bỏ danh mục, danh mục đổi slug hoặc bị ẩn -> 308 về URL chuẩn; không có bài -> 404.
// API lỗi -> throw (trang lỗi), không trả 404 nhầm.
const RecipeArticleInCategoryPage = async ({ params }) => {
  const { slug, articleSlug } = params;

  const article = await getArticle(articleSlug);
  if (!article) notFound();

  const canonicalPath = buildArticlePath(BASE_PATH, article, articleSlug);
  if (canonicalPath !== `${BASE_PATH}/${slug}/${articleSlug}`) permanentRedirect(canonicalPath);

  const rootName = await getRecipeRootName();

  return (
    <ArticleDetailClient
      slug={articleSlug}
      type={NEWS_TYPE}
      basePath={BASE_PATH}
      breadcrumbTitle={rootName}
      backLabel={`Quay lại ${rootName}`}
    />
  );
};

export default RecipeArticleInCategoryPage;
