import { getArticleRootName } from '@/utils/article-root';
import { META_DESCRIPTION, META_URL } from '@/utils/helper-server';
import { serverFetchJSON } from '@/utils/server-fetch';
import ArticleDetailClient from '@/components/article-detail-template';

const NEWS_TYPE = 'WORKSHOP';

export async function generateMetadata({ params }) {
  const { slug } = params;

  try {
    const idData = await serverFetchJSON(`/api/news/client/find-id-by-slug?slug=${slug}&type=${NEWS_TYPE}`);
    if (!idData?.id) return { title: 'Workshop Pha Chế | Gấu Lermao', description: META_DESCRIPTION };

    const data = await serverFetchJSON(`/api/news/client/${idData.id}`);
    const { title: titleData, imagesUrl, description, titleMeta } = data || {};
    const imageUrl = imagesUrl?.[0]?.replace('http://', 'https://') || '/images/preview.png';
    const title = titleMeta || `${titleData}`;
    const canonicalUrl = `${META_URL}/workshop-pha-che/${slug}`;

    return {
      title,
      description: description || META_DESCRIPTION,
      alternates: {
        canonical: canonicalUrl
      },
      openGraph: {
        title,
        description: description || META_DESCRIPTION,
        url: canonicalUrl,
        images: [{ url: imageUrl, width: 800, height: 600, alt: titleData }]
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description: description || META_DESCRIPTION,
        images: [imageUrl]
      }
    };
  } catch {
    return { title: 'Workshop Pha Chế | Gấu Lermao', description: META_DESCRIPTION };
  }
}

const WorkshopDetailPage = async ({ params }) => {
  const { slug } = params;
  const rootName = await getArticleRootName(NEWS_TYPE);

  return (
    <ArticleDetailClient
      slug={slug}
      type={NEWS_TYPE}
      basePath="/workshop-pha-che"
      breadcrumbTitle={rootName}
      backLabel={`Quay lại ${rootName}`}
    />
  );
};

export default WorkshopDetailPage;
