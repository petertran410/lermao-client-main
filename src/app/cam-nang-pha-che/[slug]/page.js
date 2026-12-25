import { cache } from 'react';
import { permanentRedirect } from 'next/navigation';
import { buildArticlePath, getMetadata } from '@/utils/helper-server';
import { serverFetch } from '@/utils/server-fetch';
import ArticleDetailClient from '@/components/article-detail-template';
import ArticleListTemplate from '@/components/article-list-template';
import {
  ARTICLE_FALLBACK_METADATA,
  BASE_PATH,
  NEWS_TYPE,
  buildArticleMetadata,
  getArticle,
  getRecipeRootName
} from '../_lib/recipe-article';

// /cam-nang-pha-che/[slug] dùng chung cho danh mục và bài viết: tìm danh mục trước, không có thì là bài viết.
// Backend chặn slug danh mục trùng slug bài viết (cả 2 chiều) nên không có URL nào bị hiểu nhầm.
// cache(): generateMetadata và page dùng chung 1 lần gọi trong cùng request (fetch no-store không tự dedupe).
// Mọi lỗi (404, API lỗi) -> null để rơi về trang bài viết như trước, không làm hỏng URL bài viết đang có.
const getCategory = cache(async (slug) => {
  try {
    const res = await serverFetch(
      `/api/news-category/client/find-by-slug/${encodeURIComponent(slug)}?type=${NEWS_TYPE}`
    );
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
});

export async function generateMetadata({ params }) {
  const { slug } = params;

  const category = await getCategory(slug);
  if (category?.id) {
    const { name, description, meta_title, meta_description } = category;
    return getMetadata({
      title: meta_title || `${name} | Gấu Lermao`,
      description: meta_description || description || undefined,
      path: `/cam-nang-pha-che/${slug}`
    });
  }

  try {
    const article = await getArticle(slug);
    if (!article) return ARTICLE_FALLBACK_METADATA;
    // Bài có danh mục: page redirect sang URL lồng, canonical trỏ thẳng URL đó.
    return buildArticleMetadata(article, buildArticlePath(BASE_PATH, article, slug));
  } catch {
    return ARTICLE_FALLBACK_METADATA;
  }
}

const CongThucDetailPage = async ({ params }) => {
  const { slug } = params;

  const category = await getCategory(slug);
  if (category?.id) {
    return (
      <ArticleListTemplate
        type={NEWS_TYPE}
        title={category.name}
        basePath="/cam-nang-pha-che"
        categoryId={category.id}
        topText={category.top_text}
        bottomContent={category.bottom_content}
        pageSize={12}
      />
    );
  }

  // Bài thuộc danh mục có URL chuẩn /cam-nang-pha-che/<danh-mục>/<bài>: URL phẳng cũ 308 sang đó (giữ link/SEO đã có).
  // API lỗi -> hiển thị như cũ (client tự tải). permanentRedirect phải nằm ngoài try/catch vì nó throw để điều hướng.
  const article = await getArticle(slug).catch(() => null);
  if (article?.newsCategory?.slug) permanentRedirect(buildArticlePath(BASE_PATH, article, slug));

  const rootName = await getRecipeRootName();

  return (
    <ArticleDetailClient
      slug={slug}
      type={NEWS_TYPE}
      basePath="/cam-nang-pha-che"
      breadcrumbTitle={rootName}
      backLabel={`Quay lại ${rootName}`}
    />
  );
};

export default CongThucDetailPage;
